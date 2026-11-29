"""
WASTE2WEALTH 4.0 - Cross-Industry Opportunity Discovery Engine
Discovers symbiotic material pairings across industrial facilities using multi-criteria
constraint-based matching, ranking algorithms, and NetworkX industrial graph analysis.
"""

import os
import sys
import math
import sqlite3
import pandas as pd
import numpy as np
import networkx as nx

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from modules.waste_dna import calculate_dna_compatibility_score
from modules.data_cleaning import standardize_material_name

DB_PATH = os.path.join(PROJECT_ROOT, "database", "waste2wealth.db")

def haversine_distance_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calculates great-circle distance between two geographic coordinates in kilometers."""
    R = 6371.0 # Earth radius in km
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (math.sin(dlat / 2.0) ** 2 + 
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2.0) ** 2)
    c = 2.0 * math.atan2(math.sqrt(a), math.sqrt(1.0 - a))
    return round(R * c, 1)

def discover_industrial_matches(
    selected_material: str = "All",
    max_radius_km: float = 350.0,
    min_compatibility_score: float = 50.0,
    min_volume_tons: float = 5.0,
    limit: int = 100
) -> pd.DataFrame:
    """
    Scans the industrial database to discover matches between waste generator factories
    and potential industrial consumer factories.
    Computes distance, logistics costs, DNA compatibility, and ranks matches.
    """
    conn = sqlite3.connect(DB_PATH)
    
    # Load waste batches with generator factory locations
    query_waste = """
    SELECT 
        w.waste_batch_id,
        w.generator_factory_id,
        f.factory_name AS supplier_name,
        f.industry_sector AS supplier_industry,
        f.cluster_location AS supplier_cluster,
        f.latitude AS supplier_lat,
        f.longitude AS supplier_lon,
        w.standard_material_name,
        w.material_category,
        w.quantity_available_tons,
        w.purity_pct,
        w.moisture_content_pct,
        w.contamination_pct,
        w.disposal_cost_usd_per_ton
    FROM waste_records w
    JOIN factories f ON w.generator_factory_id = f.factory_id
    WHERE w.quantity_available_tons >= ?
    """
    params = [min_volume_tons]
    if selected_material != "All":
        query_waste += " AND w.standard_material_name = ?"
        params.append(selected_material)
        
    df_waste = pd.read_sql_query(query_waste, conn, params=params)
    
    # Load all potential consumer factories
    df_consumers = pd.read_sql_query("""
    SELECT 
        factory_id AS consumer_factory_id,
        factory_name AS consumer_name,
        industry_sector AS consumer_industry,
        cluster_location AS consumer_cluster,
        latitude AS consumer_lat,
        longitude AS consumer_lon,
        annual_production_capacity_tons
    FROM factories
    """, conn)
    conn.close()
    
    if df_waste.empty or df_consumers.empty:
        return pd.DataFrame()

    matches = []
    
    # Evaluate pairings
    for _, waste in df_waste.iterrows():
        # Candidate consumers must not be the same factory and preferably different industry
        candidates = df_consumers[df_consumers["consumer_factory_id"] != waste["generator_factory_id"]]
        
        for _, consumer in candidates.iterrows():
            # Check DNA compatibility
            compat = calculate_dna_compatibility_score(
                material_name=waste["standard_material_name"],
                target_industry=consumer["consumer_industry"],
                purity_pct=waste["purity_pct"],
                moisture_pct=waste["moisture_content_pct"],
                contamination_pct=waste["contamination_pct"]
            )
            score = compat["composite_compatibility_score"]
            if score < min_compatibility_score:
                continue
                
            dist_km = haversine_distance_km(
                waste["supplier_lat"], waste["supplier_lon"],
                consumer["consumer_lat"], consumer["consumer_lon"]
            )
            if dist_km > max_radius_km:
                continue
                
            # Economic estimation
            # Freight: $0.11/ton-km
            freight_rate = 0.11
            transport_cost_ton = round(dist_km * freight_rate, 2)
            total_transport_usd = round(waste["quantity_available_tons"] * transport_cost_ton, 2)
            
            # Processing cost based on grade
            if "Grade A" in compat["grade"]:
                proc_cost_ton = 35.0
            elif "Grade B" in compat["grade"]:
                proc_cost_ton = 95.0
            else:
                proc_cost_ton = 160.0
            total_proc_usd = round(waste["quantity_available_tons"] * proc_cost_ton, 2)
            
            # Estimated recovery price: base commodity benchmark
            benchmark_prices = {
                "Polymers": 750.0,
                "Non-Ferrous Metals": 2100.0,
                "Ferrous Metals": 420.0,
                "Mineral Byproducts": 45.0,
                "Fibrous Materials": 180.0,
                "Textile Fibers": 620.0,
                "Organic Biomass": 85.0,
                "Chemical Solvents": 650.0
            }
            mat_cat = waste["material_category"]
            est_unit_val = benchmark_prices.get(mat_cat, 200.0) * (waste["purity_pct"] / 100.0)
            gross_val = round(waste["quantity_available_tons"] * est_unit_val, 2)
            
            avoided_landfill_usd = round(waste["quantity_available_tons"] * waste["disposal_cost_usd_per_ton"], 2)
            net_benefit = round(gross_val + avoided_landfill_usd - (total_transport_usd + total_proc_usd), 2)
            
            # Distance penalty for match ranking
            distance_score = max(0.0, 100.0 - (dist_km / max_radius_km) * 60.0)
            overall_match_rank = round(0.55 * score + 0.25 * distance_score + 0.20 * min(100.0, net_benefit / 200.0), 1)
            
            matches.append({
                "match_id": f"OPP-{len(matches)+1:04d}",
                "waste_batch_id": waste["waste_batch_id"],
                "material_name": waste["standard_material_name"],
                "material_category": waste["material_category"],
                "supplier_factory_id": waste["generator_factory_id"],
                "supplier_name": waste["supplier_name"],
                "supplier_industry": waste["supplier_industry"],
                "supplier_cluster": waste["supplier_cluster"],
                "consumer_factory_id": consumer["consumer_factory_id"],
                "consumer_name": consumer["consumer_name"],
                "consumer_industry": consumer["consumer_industry"],
                "consumer_cluster": consumer["consumer_cluster"],
                "quantity_tons": waste["quantity_available_tons"],
                "compatibility_score": score,
                "grade": compat["grade"],
                "distance_km": dist_km,
                "transport_cost_usd": total_transport_usd,
                "processing_cost_usd": total_proc_usd,
                "gross_revenue_usd": gross_val,
                "avoided_landfill_fee_usd": avoided_landfill_usd,
                "net_economic_benefit_usd": net_benefit,
                "match_ranking_score": overall_match_rank,
                "co2_abated_tons": round(waste["quantity_available_tons"] * 1.25, 1),
                "symbiosis_type": "Algorithm Matched"
            })
            
            if len(matches) >= limit * 3:
                break
        if len(matches) >= limit * 3:
            break
            
    df_matches = pd.DataFrame(matches)
    if not df_matches.empty:
        df_matches = df_matches.sort_values(by="match_ranking_score", reverse=True).head(limit)
    return df_matches

def build_industrial_network(include_historical: bool = True, min_score: float = 65.0) -> tuple[nx.DiGraph, dict]:
    """
    Constructs a NetworkX directed graph representing the industrial symbiosis ecosystem.
    Nodes: Factories (with attributes: sector, cluster, role)
    Edges: Resource exchanges (with attributes: material, volume, value, status)
    """
    G = nx.DiGraph()
    conn = sqlite3.connect(DB_PATH)
    
    # 1. Add all factory nodes
    df_fact = pd.read_sql_query("SELECT factory_id, factory_name, industry_sector, cluster_location, latitude, longitude FROM factories", conn)
    for _, f in df_fact.iterrows():
        G.add_node(
            f["factory_id"],
            name=f["factory_name"],
            sector=f["industry_sector"],
            cluster=f["cluster_location"],
            lat=f["latitude"],
            lon=f["longitude"],
            role="Factory"
        )
        
    # 2. Add Historical Verified Edges
    if include_historical:
        df_hist = pd.read_sql_query("""
        SELECT 
            supplier_factory_id, consumer_factory_id, material_name, 
            annual_volume_tons, net_economic_benefit_usd, verification_status
        FROM symbiosis_transactions
        """, conn)
        for _, row in df_hist.iterrows():
            if G.has_node(row["supplier_factory_id"]) and G.has_node(row["consumer_factory_id"]):
                G.add_edge(
                    row["supplier_factory_id"],
                    row["consumer_factory_id"],
                    material=row["material_name"],
                    volume=row["annual_volume_tons"],
                    value=row["net_economic_benefit_usd"],
                    status=row["verification_status"]
                )
    conn.close()
    
    # 3. Compute Network Graph Analytics
    num_nodes = G.number_of_nodes()
    num_edges = G.number_of_edges()
    density = round(nx.density(G), 4) if num_nodes > 1 else 0.0
    
    # Degree centrality
    deg_cent = nx.degree_centrality(G)
    top_hubs = sorted(deg_cent.items(), key=lambda x: x[1], reverse=True)[:5]
    top_hub_details = [
        {"factory_id": node, "name": G.nodes[node].get("name", node), "centrality": round(score, 4)}
        for node, score in top_hubs
    ]
    
    # Connected components (weakly connected)
    components = list(nx.weakly_connected_components(G))
    num_components = len(components)
    largest_cc_size = max(len(c) for c in components) if components else 0
    
    metrics = {
        "total_factories_nodes": num_nodes,
        "total_exchange_edges": num_edges,
        "network_density": density,
        "connected_components_count": num_components,
        "largest_symbiosis_cluster_size": largest_cc_size,
        "top_anchor_hubs": top_hub_details
    }
    return G, metrics

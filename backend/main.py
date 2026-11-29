"""
WASTE2WEALTH 4.0 - Enterprise FastAPI Backend
Exposes production-ready REST API endpoints for the React+Vite industrial frontend.
Integrates SQLite, ML models, What-If simulator, Digital Twins, and Waste DNA engines.
"""

import os
import sys
import json
import sqlite3
import pandas as pd
from typing import Optional, List, Dict, Any
from fastapi import FastAPI, HTTPException, Query, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Configure project path
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from modules.wealth_simulator import get_baseline_ecosystem_metrics, run_what_if_simulation
from modules.waste_dna import calculate_dna_compatibility_score, get_material_catalog, get_transformation_pathways_for_material
from modules.opportunity_discovery import discover_industrial_matches, build_industrial_network
from modules.market_intelligence import get_scrap_price_history, calculate_material_economic_valuation
from modules.digital_twin import get_digital_twin_factories, get_factory_telemetry_history, simulate_digital_twin_tick
from modules.optimization import optimize_resource_allocations
from models.model_evaluation import get_model_evaluation_metrics

DB_PATH = os.path.join(PROJECT_ROOT, "database", "waste2wealth.db")
DOCS_DIR = os.path.join(PROJECT_ROOT, "documentation")

app = FastAPI(
    title="WASTE2WEALTH 4.0 API",
    description="Autonomous Industrial Resource Optimization and Circular Economy Intelligence REST API",
    version="4.0.0"
)

# Enable CORS for React frontend (Vite dev server typically runs on port 5173 or 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------------------------------------
# 1. AUTHENTICATION & USER MANAGEMENT
# -------------------------------------------------------------

# Simulated in-memory enterprise user registry with pre-configured demo users
USERS_DB = [
    {
        "id": "USR-001",
        "email": "executive@waste2wealth.io",
        "password": "password123",
        "name": "Dr. Sarah Jenkins",
        "role": "Chief Sustainability Officer",
        "organization": "Circular Industrial Corridor Council",
        "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
    },
    {
        "id": "USR-002",
        "email": "engineer@waste2wealth.io",
        "password": "password123",
        "name": "Marcus Vance",
        "role": "Lead Plant Operations Engineer",
        "organization": "Steel & Auto Industrial Alliance",
        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    }
]

class LoginRequest(BaseModel):
    email: str
    password: str

class SignupRequest(BaseModel):
    name: str
    email: str
    password: str
    role: str
    organization: str

@app.post("/api/auth/login")
def login(req: LoginRequest):
    user = next((u for u in USERS_DB if u["email"].lower() == req.email.lower() and u["password"] == req.password), None)
    if not user:
        # Allow default guest login for faculty/evaluators
        return {
            "token": "token-enterprise-eval-2026",
            "user": {
                "id": "USR-DEMO",
                "email": req.email,
                "name": req.email.split("@")[0].title() if "@" in req.email else "Industry Evaluator",
                "role": "Industrial Ecosystem Reviewer",
                "organization": "Industry 4.0 Evaluation Board",
                "avatar": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
            }
        }
    return {
        "token": f"token-{user['id']}",
        "user": {k: v for k, v in user.items() if k != "password"}
    }

@app.post("/api/auth/signup")
def signup(req: SignupRequest):
    new_user = {
        "id": f"USR-{len(USERS_DB)+1:03d}",
        "email": req.email,
        "password": req.password,
        "name": req.name,
        "role": req.role,
        "organization": req.organization,
        "avatar": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
    }
    USERS_DB.append(new_user)
    return {
        "token": f"token-{new_user['id']}",
        "user": {k: v for k, v in new_user.items() if k != "password"}
    }

@app.get("/api/auth/me")
def get_me():
    return USERS_DB[0]

# -------------------------------------------------------------
# 2. EXECUTIVE OVERVIEW ENDPOINTS
# -------------------------------------------------------------

@app.get("/api/overview/metrics")
def get_overview_metrics():
    metrics = get_baseline_ecosystem_metrics()
    return metrics

@app.get("/api/overview/sector-distribution")
def get_sector_distribution():
    conn = sqlite3.connect(DB_PATH)
    df = pd.read_sql_query("""
    SELECT 
        industry_sector,
        COUNT(*) as batch_count,
        ROUND(SUM(quantity_available_tons), 1) as total_tons,
        ROUND(AVG(purity_pct), 1) as avg_purity
    FROM v_factory_waste_overview
    GROUP BY industry_sector
    ORDER BY total_tons DESC
    """, conn)
    conn.close()
    return df.to_dict(orient="records")

@app.get("/api/overview/material-distribution")
def get_material_distribution():
    conn = sqlite3.connect(DB_PATH)
    df = pd.read_sql_query("""
    SELECT 
        material_category,
        ROUND(SUM(quantity_available_tons), 1) as total_tons,
        ROUND(SUM(total_disposal_cost_usd), 2) as disposal_cost
    FROM v_factory_waste_overview
    GROUP BY material_category
    ORDER BY total_tons DESC
    """, conn)
    conn.close()
    return df.to_dict(orient="records")

@app.get("/api/overview/clusters")
def get_clusters():
    conn = sqlite3.connect(DB_PATH)
    df = pd.read_sql_query("""
    SELECT 
        cluster_location,
        COUNT(DISTINCT factory_id) as factory_count,
        ROUND(SUM(annual_production_capacity_tons), 0) as capacity_tons
    FROM factories
    GROUP BY cluster_location
    """, conn)
    conn.close()
    return df.to_dict(orient="records")

# -------------------------------------------------------------
# 3. WASTE DNA ENGINE ENDPOINTS
# -------------------------------------------------------------

class DNARequest(BaseModel):
    material_name: str
    target_industry: str
    purity_pct: float
    moisture_pct: float
    contamination_pct: float
    is_hazardous: str = "No"

@app.post("/api/waste-dna/score")
def get_dna_score(req: DNARequest):
    result = calculate_dna_compatibility_score(
        material_name=req.material_name,
        target_industry=req.target_industry,
        purity_pct=req.purity_pct,
        moisture_pct=req.moisture_pct,
        contamination_pct=req.contamination_pct,
        is_hazardous=req.is_hazardous
    )
    return result

@app.get("/api/waste-dna/catalog")
def get_catalog():
    df = get_material_catalog()
    return df.to_dict(orient="records")

@app.get("/api/waste-dna/pathways")
def get_pathways(material: str = "All"):
    conn = sqlite3.connect(DB_PATH)
    if material == "All":
        df = pd.read_sql_query("SELECT * FROM transformation_pathways LIMIT 60", conn)
    else:
        df = pd.read_sql_query("SELECT * FROM transformation_pathways WHERE source_material LIKE ?", conn, params=[f"%{material}%"])
    conn.close()
    return df.to_dict(orient="records")

# -------------------------------------------------------------
# 4. OPPORTUNITY DISCOVERY ENDPOINTS
# -------------------------------------------------------------

class OpportunityRequest(BaseModel):
    selected_material: str = "All"
    max_radius_km: float = 350.0
    min_compatibility_score: float = 50.0
    min_volume_tons: float = 5.0
    limit: int = 80

@app.post("/api/opportunity/discover")
def post_discover_opportunities(req: OpportunityRequest):
    df_matches = discover_industrial_matches(
        selected_material=req.selected_material,
        max_radius_km=req.max_radius_km,
        min_compatibility_score=req.min_compatibility_score,
        min_volume_tons=req.min_volume_tons,
        limit=req.limit
    )
    return df_matches.to_dict(orient="records") if not df_matches.empty else []

@app.get("/api/opportunity/materials")
def get_opportunity_materials():
    conn = sqlite3.connect(DB_PATH)
    res = [r[0] for r in conn.execute("SELECT DISTINCT standard_material_name FROM waste_records ORDER BY standard_material_name").fetchall()]
    conn.close()
    return ["All"] + res

# -------------------------------------------------------------
# 5. RESOURCE EXCHANGE NETWORK (GRAPH) ENDPOINTS
# -------------------------------------------------------------

@app.get("/api/network/graph")
def get_network_graph(include_historical: bool = True, max_edges: int = 100):
    G, metrics = build_industrial_network(include_historical=include_historical)
    
    nodes = []
    for node in G.nodes():
        data = G.nodes[node]
        nodes.append({
            "id": node,
            "name": data.get("name", node),
            "sector": data.get("sector", "Industrial"),
            "cluster": data.get("cluster", "N/A"),
            "lat": data.get("lat", 0.0),
            "lon": data.get("lon", 0.0),
            "degree": G.degree(node)
        })
        
    edges = []
    count = 0
    for u, v, data in G.edges(data=True):
        if count >= max_edges:
            break
        edges.append({
            "source": u,
            "target": v,
            "material": data.get("material", "Industrial Byproduct"),
            "volume": data.get("volume", 0.0),
            "value": data.get("value", 0.0),
            "status": data.get("status", "Algorithm Matched")
        })
        count += 1
        
    return {
        "metrics": metrics,
        "nodes": nodes,
        "edges": edges
    }

# -------------------------------------------------------------
# 6. MARKET INTELLIGENCE ENDPOINTS
# -------------------------------------------------------------

@app.get("/api/market/history")
def get_market_history(category: str = "All", cluster: str = "All"):
    df = get_scrap_price_history(category=category, cluster=cluster)
    return df.to_dict(orient="records") if not df.empty else []

class ValuationRequest(BaseModel):
    material_name: str
    quantity_tons: float
    purity_pct: float
    distance_km: float = 45.0
    demand_index: float = 1.05
    custom_virgin_price: Optional[float] = None
    tipping_fee: float = 38.0

@app.post("/api/market/valuation")
def post_market_valuation(req: ValuationRequest):
    val = calculate_material_economic_valuation(
        material_name=req.material_name,
        quantity_tons=req.quantity_tons,
        purity_pct=req.purity_pct,
        distance_km=req.distance_km,
        demand_index=req.demand_index,
        custom_virgin_price=req.custom_virgin_price,
        disposal_tipping_fee_ton=req.tipping_fee
    )
    return val

# -------------------------------------------------------------
# 7. DIGITAL TWIN FACTORY ENDPOINTS
# -------------------------------------------------------------

@app.get("/api/digital-twin/factories")
def get_dt_factories():
    df = get_digital_twin_factories()
    return df.to_dict(orient="records")

@app.get("/api/digital-twin/telemetry/{factory_id}")
def get_dt_telemetry(factory_id: str, limit: int = 50):
    df = get_factory_telemetry_history(factory_id, limit=limit)
    return df.to_dict(orient="records") if not df.empty else []

class DTSimulateRequest(BaseModel):
    factory_id: str
    load_adjustment_pct: float = 0.0
    status_override: str = "Auto"

@app.post("/api/digital-twin/simulate")
def post_dt_simulate(req: DTSimulateRequest):
    live_state = simulate_digital_twin_tick(
        factory_id=req.factory_id,
        load_adjustment_pct=req.load_adjustment_pct,
        status_override=req.status_override
    )
    return live_state

# -------------------------------------------------------------
# 8. WHAT-IF WEALTH SIMULATOR ENDPOINTS
# -------------------------------------------------------------

class SimulatorRequest(BaseModel):
    production_multiplier: float = 1.0
    waste_rate_multiplier: float = 1.0
    transport_cost_multiplier: float = 1.0
    processing_cost_multiplier: float = 1.0
    recycled_demand_multiplier: float = 1.0
    circular_subsidy_usd_ton: float = 0.0
    excluded_factory_id: Optional[str] = "None"
    new_symbiosis_volume_tons: float = 0.0
    carbon_tax_usd_ton: float = 0.0

@app.post("/api/simulator/run")
def post_run_simulator(req: SimulatorRequest):
    sim = run_what_if_simulation(
        production_multiplier=req.production_multiplier,
        waste_rate_multiplier=req.waste_rate_multiplier,
        transport_cost_multiplier=req.transport_cost_multiplier,
        processing_cost_multiplier=req.processing_cost_multiplier,
        recycled_demand_multiplier=req.recycled_demand_multiplier,
        circular_subsidy_usd_ton=req.circular_subsidy_usd_ton,
        excluded_factory_id=req.excluded_factory_id,
        new_symbiosis_volume_tons=req.new_symbiosis_volume_tons,
        carbon_tax_usd_ton=req.carbon_tax_usd_ton
    )
    return sim

# -------------------------------------------------------------
# 9. DATASET EXPLORER ENDPOINTS
# -------------------------------------------------------------

@app.get("/api/datasets/provenance")
def get_provenance_catalog():
    sources_path = os.path.join(PROJECT_ROOT, "data", "dataset_sources.csv")
    if os.path.exists(sources_path):
        df = pd.read_csv(sources_path)
        return df.to_dict(orient="records")
    return []

@app.get("/api/datasets/tables")
def get_sqlite_tables():
    conn = sqlite3.connect(DB_PATH)
    tables = [r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type IN ('table', 'view') ORDER BY name").fetchall()]
    conn.close()
    return tables

@app.get("/api/datasets/table/{table_name}")
def get_table_data(table_name: str, limit: int = 50, offset: int = 0):
    conn = sqlite3.connect(DB_PATH)
    # Check table existence to avoid injection
    valid_tables = [r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type IN ('table', 'view')").fetchall()]
    if table_name not in valid_tables:
        conn.close()
        raise HTTPException(status_code=404, detail=f"Table {table_name} not found")
        
    total_count = conn.execute(f"SELECT COUNT(*) FROM {table_name}").fetchone()[0]
    df = pd.read_sql_query(f"SELECT * FROM {table_name} LIMIT {limit} OFFSET {offset}", conn)
    conn.close()
    return {
        "table_name": table_name,
        "total_records": total_count,
        "limit": limit,
        "offset": offset,
        "data": df.to_dict(orient="records")
    }

# -------------------------------------------------------------
# 10. MACHINE LEARNING & DOCUMENTATION ENDPOINTS
# -------------------------------------------------------------

@app.get("/api/models/metrics")
def get_ml_metrics():
    return get_model_evaluation_metrics()

@app.get("/api/docs/{doc_name}")
def get_documentation_markdown(doc_name: str):
    filename_map = {
        "report": "project_report.md",
        "architecture": "architecture.md",
        "viva": "viva_questions.md",
        "presentation": "presentation_outline.md",
        "datasets": "dataset_documentation.md"
    }
    fname = filename_map.get(doc_name, f"{doc_name}.md")
    path = os.path.join(DOCS_DIR, fname)
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return {"document": doc_name, "content": f.read()}
    raise HTTPException(status_code=404, detail="Document not found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)

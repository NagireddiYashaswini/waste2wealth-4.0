"""
WASTE2WEALTH 4.0 - What-If Wealth Simulator Engine
Signature simulation engine enabling dynamic sensitivity analysis, factory outages,
demand shifts, subsidy modeling, and circular macroeconomic impact recalculations.
"""

import os
import sys
import sqlite3
import pandas as pd
import numpy as np

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

DB_PATH = os.path.join(PROJECT_ROOT, "database", "waste2wealth.db")

def get_baseline_ecosystem_metrics() -> dict:
    """Calculates ground-truth baseline metrics from the SQLite database."""
    conn = sqlite3.connect(DB_PATH)
    
    # Annualized waste generation across 150 monitored industrial facilities (typical 10% scrap/byproduct rate)
    df_fact = pd.read_sql_query("SELECT SUM(annual_production_capacity_tons * 0.10) AS total_gen FROM factories", conn)
    total_waste_gen = float(df_fact["total_gen"].iloc[0] or 1200000.0)
    
    df_waste_sample = pd.read_sql_query("SELECT AVG(disposal_cost_usd_per_ton) AS avg_disp_cost FROM waste_records", conn)
    avg_disposal_cost = float(df_waste_sample["avg_disp_cost"].iloc[0] or 36.0)
    baseline_disposal_cost = total_waste_gen * avg_disposal_cost
    
    # Baseline verified exchanges
    df_sym = pd.read_sql_query("""
    SELECT 
        SUM(annual_volume_tons) AS recovered_tons,
        SUM(gross_transaction_usd) AS gross_rev,
        SUM(transport_cost_usd) AS trans_cost,
        SUM(processing_cost_usd) AS proc_cost,
        SUM(net_economic_benefit_usd) AS net_wealth,
        SUM(co2_abatement_tons) AS co2_saved,
        COUNT(*) AS exchange_count
    FROM symbiosis_transactions
    """, conn)
    conn.close()
    
    recovered_tons = float(df_sym["recovered_tons"].iloc[0] or 0.0)
    gross_rev = float(df_sym["gross_rev"].iloc[0] or 0.0)
    trans_cost = float(df_sym["trans_cost"].iloc[0] or 0.0)
    proc_cost = float(df_sym["proc_cost"].iloc[0] or 0.0)
    net_wealth = float(df_sym["net_wealth"].iloc[0] or 0.0)
    co2_saved = float(df_sym["co2_saved"].iloc[0] or 0.0)
    exchange_count = int(df_sym["exchange_count"].iloc[0] or 0)
    
    diversion_rate = round(min(100.0, max(0.0, (recovered_tons / total_waste_gen) * 100.0)), 1) if total_waste_gen > 0 else 0.0
    
    return {
        "total_waste_generated_tons": round(total_waste_gen, 1),
        "total_waste_recovered_tons": round(recovered_tons, 1),
        "landfill_diversion_rate_pct": diversion_rate,
        "gross_material_revenue_usd": round(gross_rev, 2),
        "total_processing_cost_usd": round(proc_cost, 2),
        "total_transport_cost_usd": round(trans_cost, 2),
        "avoided_disposal_fees_usd": round(baseline_disposal_cost * (diversion_rate / 100.0), 2),
        "net_economic_wealth_usd": round(net_wealth, 2),
        "carbon_abatement_tons_co2": round(co2_saved, 1),
        "active_symbiosis_links": exchange_count
    }

def run_what_if_simulation(
    production_multiplier: float = 1.0,
    waste_rate_multiplier: float = 1.0,
    transport_cost_multiplier: float = 1.0,
    processing_cost_multiplier: float = 1.0,
    recycled_demand_multiplier: float = 1.0,
    circular_subsidy_usd_ton: float = 0.0,
    excluded_factory_id: str = None,
    new_symbiosis_volume_tons: float = 0.0,
    carbon_tax_usd_ton: float = 0.0
) -> dict:
    """
    Executes a multi-parameter What-If simulation recalculating all circular economy KPIs.
    All calculations are derived dynamically from underlying facility and transaction records.
    """
    baseline = get_baseline_ecosystem_metrics()
    
    conn = sqlite3.connect(DB_PATH)
    
    # 1. Recalculate Waste Generation
    if excluded_factory_id and excluded_factory_id != "None":
        df_fact = pd.read_sql_query("SELECT SUM(annual_production_capacity_tons * 0.10) AS total_gen FROM factories WHERE factory_id != ?", conn, params=[excluded_factory_id])
    else:
        df_fact = pd.read_sql_query("SELECT SUM(annual_production_capacity_tons * 0.10) AS total_gen FROM factories", conn)
    sim_waste_gen = float(df_fact["total_gen"].iloc[0] or 1200000.0) * production_multiplier * waste_rate_multiplier
    
    # 2. Recalculate Symbiosis Transactions
    sym_query = """
    SELECT 
        supplier_factory_id, consumer_factory_id, material_name, 
        annual_volume_tons, unit_price_usd_ton, distance_km,
        transport_cost_usd, processing_cost_usd, co2_abatement_tons
    FROM symbiosis_transactions
    """
    df_sym = pd.read_sql_query(sym_query, conn)
    conn.close()
    
    if excluded_factory_id and excluded_factory_id != "None":
        df_sym = df_sym[
            (df_sym["supplier_factory_id"] != excluded_factory_id) & 
            (df_sym["consumer_factory_id"] != excluded_factory_id)
        ]
        
    # Demand multiplier boosts absorption capacity of secondary materials
    absorption_factor = min(1.8, max(0.4, (recycled_demand_multiplier * production_multiplier) ** 0.85))
    sim_recovered_tons = float((df_sym["annual_volume_tons"] * absorption_factor).sum()) + float(new_symbiosis_volume_tons)
    sim_recovered_tons = min(sim_waste_gen, sim_recovered_tons) # Cannot recover more than generated
    
    # Price adjustment with demand shifts
    price_elasticity = (recycled_demand_multiplier - 1.0) * 0.35 # +35% price increase if demand doubles
    effective_unit_prices = df_sym["unit_price_usd_ton"] * (1.0 + price_elasticity)
    
    sim_gross_rev = float((df_sym["annual_volume_tons"] * absorption_factor * effective_unit_prices).sum())
    if new_symbiosis_volume_tons > 0:
        sim_gross_rev += float(new_symbiosis_volume_tons * 450.0) # benchmark average
        
    # Logistics cost recalculation
    sim_trans_cost = float((df_sym["transport_cost_usd"] * absorption_factor * transport_cost_multiplier).sum())
    if new_symbiosis_volume_tons > 0:
        sim_trans_cost += float(new_symbiosis_volume_tons * 35.0 * 0.11 * transport_cost_multiplier)
        
    # Processing cost recalculation
    sim_proc_cost = float((df_sym["processing_cost_usd"] * absorption_factor * processing_cost_multiplier).sum())
    if new_symbiosis_volume_tons > 0:
        sim_proc_cost += float(new_symbiosis_volume_tons * 75.0 * processing_cost_multiplier)
        
    # Circular subsidy benefit
    subsidy_total_usd = float(sim_recovered_tons * circular_subsidy_usd_ton)
    
    # Avoided disposal fees (Landfill tipping fees: ~$36/ton avg)
    avg_tipping_fee = 36.0
    sim_avoided_tipping_fee = float(sim_recovered_tons * avg_tipping_fee)
    
    # Carbon Abatement and Carbon Tax Benefit
    sim_co2_abatement = float((df_sym["co2_abatement_tons"] * absorption_factor).sum())
    if new_symbiosis_volume_tons > 0:
        sim_co2_abatement += float(new_symbiosis_volume_tons * 1.35)
    carbon_tax_savings_usd = float(sim_co2_abatement * carbon_tax_usd_ton)
    
    # Net Economic Wealth Created:
    # (Gross Revenue + Avoided Landfill + Subsidy + Carbon Tax Saved) - (Processing + Transport)
    sim_net_wealth = (sim_gross_rev + sim_avoided_tipping_fee + subsidy_total_usd + carbon_tax_savings_usd) - (sim_proc_cost + sim_trans_cost)
    
    sim_diversion_rate = round((sim_recovered_tons / sim_waste_gen) * 100.0, 1) if sim_waste_gen > 0 else 0.0
    
    sim_results = {
        "total_waste_generated_tons": round(sim_waste_gen, 1),
        "total_waste_recovered_tons": round(sim_recovered_tons, 1),
        "landfill_diversion_rate_pct": sim_diversion_rate,
        "gross_material_revenue_usd": round(sim_gross_rev, 2),
        "total_processing_cost_usd": round(sim_proc_cost, 2),
        "total_transport_cost_usd": round(sim_trans_cost, 2),
        "circular_subsidy_benefit_usd": round(subsidy_total_usd, 2),
        "carbon_tax_savings_usd": round(carbon_tax_savings_usd, 2),
        "avoided_disposal_fees_usd": round(sim_avoided_tipping_fee, 2),
        "net_economic_wealth_usd": round(sim_net_wealth, 2),
        "carbon_abatement_tons_co2": round(sim_co2_abatement, 1),
        "active_symbiosis_links": len(df_sym) + (1 if new_symbiosis_volume_tons > 0 else 0)
    }
    
    # Compute Deltas vs Baseline
    deltas = {}
    pct_changes = {}
    for k in baseline.keys():
        b_val = baseline[k]
        s_val = sim_results.get(k, 0.0)
        d = round(s_val - b_val, 2)
        deltas[k] = d
        pct = round((d / b_val) * 100.0, 1) if b_val != 0 else 0.0
        pct_changes[k] = pct
        
    # Generate Narrative Explanation
    narratives = []
    if production_multiplier != 1.0:
        dir_word = "increased" if production_multiplier > 1.0 else "contracted"
        pct_val = abs(round((production_multiplier - 1.0) * 100))
        narratives.append(f"Production scale {dir_word} by {pct_val}%, shifting industrial waste generation from {baseline['total_waste_generated_tons']:,} to {sim_results['total_waste_generated_tons']:,} tons.")
    if transport_cost_multiplier > 1.0:
        pct_val = round((transport_cost_multiplier - 1.0) * 100)
        narratives.append(f"Logistics tariff inflation (+{pct_val}%) added ${deltas['total_transport_cost_usd']:,} to freight outlays, testing regional economic margins.")
    if recycled_demand_multiplier > 1.0:
        narratives.append(f"Secondary material demand surge elevated circular recovery rate to {sim_results['landfill_diversion_rate_pct']}%, capturing ${deltas['gross_material_revenue_usd']:,} in additional revenue.")
    if excluded_factory_id and excluded_factory_id != "None":
        narratives.append(f"Factory outage simulation for [{excluded_factory_id}] severed dependent exchange channels, removing tons from the regional loop.")
    if circular_subsidy_usd_ton > 0:
        narratives.append(f"Policy incentive of ${circular_subsidy_usd_ton}/ton injected ${subsidy_total_usd:,} directly into circular processing margins.")
    if carbon_tax_usd_ton > 0:
        narratives.append(f"Carbon pricing at ${carbon_tax_usd_ton}/ton CO2 created ${carbon_tax_savings_usd:,} in avoided carbon tax liabilities through circular diversion.")
        
    if not narratives:
        narratives.append("Simulation parameters reflect the calibrated steady-state baseline operations.")
        
    return {
        "baseline": baseline,
        "simulated": sim_results,
        "deltas": deltas,
        "pct_changes": pct_changes,
        "narrative_summary": " ".join(narratives)
    }

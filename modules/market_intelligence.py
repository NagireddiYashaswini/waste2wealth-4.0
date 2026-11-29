"""
WASTE2WEALTH 4.0 - Industrial Market Intelligence Engine
Analyzes historical scrap quotations, predicts material recovery value via ML,
and computes complete circular economic balance sheets.
"""

import os
import sys
import sqlite3
import pandas as pd
import numpy as np

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from models.model_evaluation import predict_material_recovery_value, get_model_evaluation_metrics
from modules.data_cleaning import standardize_material_name

DB_PATH = os.path.join(PROJECT_ROOT, "database", "waste2wealth.db")

def get_scrap_price_history(category: str = "All", cluster: str = "All") -> pd.DataFrame:
    """Retrieves historical scrap market quotation time series."""
    conn = sqlite3.connect(DB_PATH)
    query = "SELECT date, material_name, material_category, trading_cluster, scrap_quote_usd_ton, daily_high_usd_ton, daily_low_usd_ton, virgin_material_ref_usd_ton, market_demand_index FROM scrap_prices WHERE 1=1"
    params = []
    if category != "All":
        query += " AND material_category = ?"
        params.append(category)
    if cluster != "All":
        query += " AND trading_cluster = ?"
        params.append(cluster)
    query += " ORDER BY date ASC"
    df = pd.read_sql_query(query, conn, params=params)
    conn.close()
    return df

def calculate_material_economic_valuation(
    material_name: str,
    quantity_tons: float,
    purity_pct: float,
    distance_km: float = 45.0,
    demand_index: float = 1.0,
    custom_virgin_price: float = None,
    disposal_tipping_fee_ton: float = 38.0
) -> dict:
    """
    Performs comprehensive economic intelligence valuation using the champion ML model:
    Computes virgin baseline, predicted recovery quote, processing OPEX, logistics freight,
    avoided landfill fees, net economic benefit, and ROI.
    """
    mat_id, canonical_name, category = standardize_material_name(material_name)
    
    # Retrieve technical properties from DB
    conn = sqlite3.connect(DB_PATH)
    query = "SELECT density_g_cm3, calorific_value_mj_kg, embodied_carbon_kg_co2_kg, virgin_market_ref_usd_ton FROM material_properties WHERE base_material LIKE ? LIMIT 1"
    res = conn.execute(query, (f"%{canonical_name}%",)).fetchone()
    conn.close()
    
    density = res[0] if res else 1.5
    calorific = res[1] if res else 15.0
    co2_factor = res[2] if res else 1.8
    virgin_ref = custom_virgin_price if custom_virgin_price is not None else (res[3] if res else 1000.0)
    
    # Predict unit recovery value via ML Regressor
    pred_unit_val = predict_material_recovery_value(
        virgin_price_usd=virgin_ref,
        demand_index=demand_index,
        purity_pct=purity_pct,
        density_g_cm3=density,
        calorific_mj_kg=calorific,
        embodied_co2=co2_factor,
        material_category=category
    )
    
    gross_recovery_value = round(quantity_tons * pred_unit_val, 2)
    virgin_baseline_cost = round(quantity_tons * virgin_ref, 2)
    
    # Processing OPEX estimation
    base_proc_rates = {
        "Polymers": 115.0,
        "Non-Ferrous Metals": 230.0,
        "Ferrous Metals": 95.0,
        "Mineral Byproducts": 18.0,
        "Fibrous Materials": 75.0,
        "Textile Fibers": 130.0,
        "Organic Biomass": 35.0,
        "Chemical Solvents": 190.0
    }
    unit_proc_cost = base_proc_rates.get(category, 60.0) * (1.0 + (100.0 - purity_pct) / 100.0)
    total_processing_cost = round(quantity_tons * unit_proc_cost, 2)
    
    # Logistics freight cost ($0.11/ton-km)
    freight_rate = 0.11
    total_transport_cost = round(quantity_tons * distance_km * freight_rate, 2)
    
    # Avoided landfill disposal cost
    avoided_disposal_fee = round(quantity_tons * disposal_tipping_fee_ton, 2)
    
    # Total circular expenditure
    total_expenditure = total_processing_cost + total_transport_cost
    
    # Net Economic Benefit
    net_economic_benefit = round((gross_recovery_value + avoided_disposal_fee) - total_expenditure, 2)
    
    # Return on Investment (ROI %)
    roi_pct = round((net_economic_benefit / total_expenditure) * 100.0, 1) if total_expenditure > 0 else 0.0
    
    # Carbon Abatement
    co2_abatement_tons = round(quantity_tons * co2_factor * (purity_pct / 100.0) * 0.85, 2)
    
    return {
        "material_name": canonical_name,
        "category": category,
        "quantity_tons": quantity_tons,
        "purity_pct": purity_pct,
        "predicted_unit_recovery_usd_ton": pred_unit_val,
        "virgin_material_ref_usd_ton": virgin_ref,
        "virgin_baseline_cost_usd": virgin_baseline_cost,
        "gross_recovery_value_usd": gross_recovery_value,
        "processing_cost_usd": total_processing_cost,
        "transport_cost_usd": total_transport_cost,
        "avoided_landfill_tipping_fee_usd": avoided_disposal_fee,
        "total_circular_expenditure_usd": total_expenditure,
        "net_economic_benefit_usd": net_benefit if (net_benefit := net_economic_benefit) > 0 else 0.0,
        "return_on_investment_pct": roi_pct,
        "co2_abatement_tons": co2_abatement_tons,
        "economic_viability_verdict": "Highly Profitable Circular Exchange" if roi_pct > 35 else ("Marginally Viable / Subsidy Recommended" if roi_pct > 0 else "Unfavorable Without Co-Financing"),
        "is_ml_predicted": True
    }

"""
WASTE2WEALTH 4.0 - Model Evaluation & Inference Utilities
Provides helper functions for querying model performance, feature importances,
and performing online inference for valuation and clustering.
"""

import os
import json
import joblib
import pandas as pd
import numpy as np

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(PROJECT_ROOT, "models", "saved_models")

def load_valuation_model():
    """Loads the trained regression pipeline for scrap / material recovery value."""
    model_path = os.path.join(MODEL_DIR, "scrap_value_regressor.joblib")
    if os.path.exists(model_path):
        return joblib.load(model_path)
    return None

def load_factory_clusterer():
    """Loads the factory clustering pipeline."""
    cluster_path = os.path.join(MODEL_DIR, "factory_clusterer.joblib")
    if os.path.exists(cluster_path):
        return joblib.load(cluster_path)
    return None

def get_model_evaluation_metrics():
    """Reads the JSON model evaluation metrics."""
    metrics_path = os.path.join(MODEL_DIR, "model_metrics.json")
    if os.path.exists(metrics_path):
        with open(metrics_path, "r") as f:
            return json.load(f)
    return {}

def predict_material_recovery_value(
    virgin_price_usd: float,
    demand_index: float,
    purity_pct: float,
    density_g_cm3: float,
    calorific_mj_kg: float,
    embodied_co2: float,
    material_category: str,
    trading_cluster: str = "Western Automotive & Chem Belt"
) -> float:
    """
    Predicts the expected secondary market scrap / recovery value ($/ton)
    using the trained champion regression model.
    """
    model = load_valuation_model()
    if model is None:
        # Fallback heuristic if model not yet trained
        return round(virgin_price_usd * (purity_pct / 100.0) * 0.55 * demand_index, 2)
        
    input_df = pd.DataFrame([{
        "virgin_material_ref_usd_ton": float(virgin_price_usd),
        "market_demand_index": float(demand_index),
        "nominal_purity_pct": float(purity_pct),
        "density_g_cm3": float(density_g_cm3),
        "calorific_value_mj_kg": float(calorific_mj_kg),
        "embodied_carbon_kg_co2_kg": float(embodied_co2),
        "material_category": str(material_category),
        "trading_cluster": str(trading_cluster)
    }])
    
    pred = model.predict(input_df)[0]
    return float(round(max(5.0, pred), 2))

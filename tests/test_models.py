"""
Unit Tests for WASTE2WEALTH 4.0 Machine Learning Models
Tests champion regressor inference, model serialization, and performance thresholds.
"""

import os
import json
import pytest
from models.model_evaluation import (
    load_valuation_model,
    load_factory_clusterer,
    predict_material_recovery_value,
    get_model_evaluation_metrics
)

def test_model_files_exist():
    """Ensures serializations exist in models/saved_models."""
    model = load_valuation_model()
    assert model is not None, "Champion valuation regressor not loaded!"
    
    clusterer = load_factory_clusterer()
    assert clusterer is not None, "Factory clusterer model not loaded!"

def test_model_metrics_validity():
    """Validates model metrics metadata and performance thresholds."""
    metrics = get_model_evaluation_metrics()
    assert "regression_benchmarks" in metrics, "Missing regression benchmarks!"
    assert "Random Forest Regressor" in metrics["regression_benchmarks"]
    
    rf_metrics = metrics["regression_benchmarks"]["Random Forest Regressor"]
    assert rf_metrics["R2_Score"] > 0.85, f"Random Forest R2 score too low: {rf_metrics['R2_Score']}"
    assert rf_metrics["MAE_usd"] > 0, "MAE must be positive"

def test_online_valuation_prediction():
    """Verifies online inference for secondary recovery value."""
    pred_val = predict_material_recovery_value(
        virgin_price_usd=1350.0,
        demand_index=1.0,
        purity_pct=92.0,
        density_g_cm3=0.95,
        calorific_mj_kg=43.5,
        embodied_co2=1.95,
        material_category="Polymers"
    )
    assert isinstance(pred_val, float)
    assert 200.0 <= pred_val <= 1400.0, f"Predicted valuation ${pred_val} out of realistic bounds"

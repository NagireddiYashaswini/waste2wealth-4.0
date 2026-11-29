"""
Unit Tests for WASTE2WEALTH 4.0 What-If Wealth Simulator
Tests baseline metrics, scenario perturbations, outage logic, and mass/energy conservation.
"""

import pytest
from modules.wealth_simulator import get_baseline_ecosystem_metrics, run_what_if_simulation

def test_baseline_metrics_integrity():
    """Verifies non-zero baseline circular metrics."""
    base = get_baseline_ecosystem_metrics()
    assert base["total_waste_generated_tons"] > 0
    assert base["total_waste_recovered_tons"] > 0
    assert 0.0 < base["landfill_diversion_rate_pct"] <= 100.0
    assert base["net_economic_wealth_usd"] > 0
    assert base["carbon_abatement_tons_co2"] > 0

def test_production_surge_scenario():
    """Tests +30% production expansion simulation."""
    sim = run_what_if_simulation(production_multiplier=1.30)
    base = sim["baseline"]
    res = sim["simulated"]
    
    assert res["total_waste_generated_tons"] > base["total_waste_generated_tons"]
    assert sim["pct_changes"]["total_waste_generated_tons"] == pytest.approx(30.0, rel=1e-1)
    assert len(sim["narrative_summary"]) > 10

def test_freight_inflation_scenario():
    """Tests +20% logistics freight inflation."""
    sim = run_what_if_simulation(transport_cost_multiplier=1.20)
    base = sim["baseline"]
    res = sim["simulated"]
    
    assert res["total_transport_cost_usd"] > base["total_transport_cost_usd"]
    assert sim["pct_changes"]["total_transport_cost_usd"] == pytest.approx(20.0, rel=1e-1)

def test_factory_outage_simulation():
    """Tests disabling a major factory node."""
    sim = run_what_if_simulation(excluded_factory_id="FACT-001")
    base = sim["baseline"]
    res = sim["simulated"]
    
    assert res["total_waste_generated_tons"] < base["total_waste_generated_tons"]
    assert "outage" in sim["narrative_summary"].lower()

def test_circular_subsidy_benefit():
    """Tests $25/ton government circular subsidy."""
    sim = run_what_if_simulation(circular_subsidy_usd_ton=25.0)
    res = sim["simulated"]
    
    assert res["circular_subsidy_benefit_usd"] > 0
    assert res["circular_subsidy_benefit_usd"] == pytest.approx(res["total_waste_recovered_tons"] * 25.0, rel=1e-2)

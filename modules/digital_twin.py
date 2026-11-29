"""
WASTE2WEALTH 4.0 - Industrial Digital Twin Engine
Simulates real-time cyber-physical factory telemetry: active power, power factor,
thermal dynamics, machine operating states, real-time waste generation, and carbon metrics.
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

def get_digital_twin_factories() -> pd.DataFrame:
    """Retrieves all monitored factory digital twins with current telemetry metrics."""
    conn = sqlite3.connect(DB_PATH)
    query = """
    SELECT 
        f.factory_id,
        f.factory_name,
        f.industry_sector,
        f.cluster_location,
        f.annual_production_capacity_tons,
        f.power_demand_mw,
        f.grid_reliability_pct,
        f.iso14001_certified,
        f.primary_waste_stream,
        f.ai_symbiosis_cluster
    FROM factories f
    ORDER BY f.factory_id
    """
    df = pd.read_sql_query(query, conn)
    conn.close()
    return df

def get_factory_telemetry_history(factory_id: str, limit: int = 100) -> pd.DataFrame:
    """Retrieves chronological IoT sensor telemetry stream for a specific factory digital twin."""
    conn = sqlite3.connect(DB_PATH)
    query = """
    SELECT 
        sensor_reading_id,
        timestamp,
        machine_operating_status,
        active_power_kw,
        power_factor,
        carbon_emissions_kg_co2_hr,
        real_time_waste_gen_tons_hr,
        ambient_temperature_c,
        machine_core_temperature_c,
        vibration_rms_mm_s,
        sensor_health_flag
    FROM digital_twin_telemetry
    WHERE factory_id = ?
    ORDER BY timestamp DESC
    LIMIT ?
    """
    df = pd.read_sql_query(query, conn, params=[factory_id, limit])
    conn.close()
    if not df.empty:
        df["timestamp"] = pd.to_datetime(df["timestamp"])
        df = df.sort_values(by="timestamp")
    return df

def simulate_digital_twin_tick(
    factory_id: str,
    load_adjustment_pct: float = 0.0,
    status_override: str = "Auto"
) -> dict:
    """
    Simulates a dynamic cyber-physical telemetry step for the factory digital twin,
    updating power consumption, thermal load, and waste generation.
    """
    conn = sqlite3.connect(DB_PATH)
    query = "SELECT factory_name, industry_sector, power_demand_mw, primary_waste_stream FROM factories WHERE factory_id = ?"
    res = conn.execute(query, (factory_id,)).fetchone()
    conn.close()
    
    if not res:
        return {}
        
    f_name, sector, base_mw, waste_stream = res
    
    # Determine machine status
    if status_override != "Auto":
        status = status_override
    else:
        status = "Running"
        
    status_mult = 1.0 if status == "Running" else (0.22 if status == "Idle" else 0.05)
    effective_load = max(0.1, (1.0 + load_adjustment_pct / 100.0) * status_mult)
    
    active_power_kw = round(base_mw * 1000.0 * effective_load, 1)
    power_factor = round(0.96 if status == "Running" else 0.78, 2)
    emissions_kg_co2_hr = round(active_power_kw * 0.72, 2)
    
    # Waste generation rate (tons/hr)
    waste_rate_tons_hr = round((active_power_kw / 1000.0) * 0.28, 3) if status == "Running" else 0.0
    
    # Core temperature model
    core_temp_c = round(32.0 + (active_power_kw / 45.0), 1)
    vibration_rms = round(1.8 * (active_power_kw / (base_mw * 1000.0)), 2) if status == "Running" else 0.1
    
    # Health diagnosis
    if core_temp_c > 85.0:
        thermal_status = "Thermal Warning: High Heat Dissipation"
    elif core_temp_c > 70.0:
        thermal_status = "Elevated: Active Cooling Engaged"
    else:
        thermal_status = "Nominal Thermal Envelope"
        
    return {
        "factory_id": factory_id,
        "factory_name": f_name,
        "industry_sector": sector,
        "machine_operating_status": status,
        "active_power_kw": active_power_kw,
        "power_factor": power_factor,
        "carbon_emissions_kg_co2_hr": emissions_kg_co2_hr,
        "real_time_waste_gen_tons_hr": waste_rate_tons_hr,
        "machine_core_temperature_c": core_temp_c,
        "vibration_rms_mm_s": vibration_rms,
        "thermal_status": thermal_status,
        "waste_stream": waste_stream
    }

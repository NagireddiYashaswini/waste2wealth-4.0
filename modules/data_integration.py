"""
WASTE2WEALTH 4.0 - Multi-Source Data Integration Pipeline
Ingests raw benchmarks and synthetic industrial records, applies standardization,
merges heterogeneous datasets, creates unified analytical views, and saves
to SQLite database and processed CSV files.
"""

import os
import sys
import sqlite3
import pandas as pd

# Add project root to sys.path
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from modules.data_cleaning import (
    standardize_material_name,
    clean_waste_dataframe,
    detect_and_cap_outliers
)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_RAW_DIR = os.path.join(BASE_DIR, "data", "raw")
DATA_SYNTH_DIR = os.path.join(BASE_DIR, "data", "synthetic")
DATA_PROCESSED_DIR = os.path.join(BASE_DIR, "data", "processed")
DB_PATH = os.path.join(BASE_DIR, "database", "waste2wealth.db")

def run_data_integration():
    print("=" * 60)
    print("WASTE2WEALTH 4.0: Executing Data Integration Pipeline")
    print("=" * 60)
    
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    os.makedirs(DATA_PROCESSED_DIR, exist_ok=True)
    
    conn = sqlite3.connect(DB_PATH)
    
    # 1. Ingest & Process Factory Profiles
    print("[1/10] Integrating Factory Profiles...")
    df_factories = pd.read_csv(os.path.join(DATA_SYNTH_DIR, "factory_profiles.csv"))
    df_factories = df_factories.drop_duplicates(subset=["factory_id"])
    df_factories.to_sql("factories", conn, if_exists="replace", index=False)
    df_factories.to_csv(os.path.join(DATA_PROCESSED_DIR, "factories_cleaned.csv"), index=False)
    
    # 2. Ingest & Process Material Properties
    print("[2/10] Integrating Material Properties...")
    df_materials = pd.read_csv(os.path.join(DATA_SYNTH_DIR, "material_properties.csv"))
    df_materials = df_materials.drop_duplicates(subset=["material_id"])
    df_materials.to_sql("material_properties", conn, if_exists="replace", index=False)
    df_materials.to_csv(os.path.join(DATA_PROCESSED_DIR, "material_properties_cleaned.csv"), index=False)
    
    # 3. Ingest & Clean Industrial Waste Records
    print("[3/10] Ingesting and Cleaning Waste Batch Records...")
    df_waste = pd.read_csv(os.path.join(DATA_SYNTH_DIR, "industrial_waste_records.csv"))
    df_waste_clean = clean_waste_dataframe(df_waste)
    df_waste_clean.to_sql("waste_records", conn, if_exists="replace", index=False)
    df_waste_clean.to_csv(os.path.join(DATA_PROCESSED_DIR, "waste_records_cleaned.csv"), index=False)
    
    # 4. Ingest & Process Transformation Mapping
    print("[4/10] Integrating Waste Transformation Pathways...")
    df_trans = pd.read_csv(os.path.join(DATA_SYNTH_DIR, "waste_transformation_mapping.csv"))
    df_trans.to_sql("transformation_pathways", conn, if_exists="replace", index=False)
    df_trans.to_csv(os.path.join(DATA_PROCESSED_DIR, "transformation_pathways_cleaned.csv"), index=False)
    
    # 5. Ingest & Process Symbiosis Records
    print("[5/10] Integrating Industrial Symbiosis Transactions...")
    df_symbiosis = pd.read_csv(os.path.join(DATA_SYNTH_DIR, "industrial_symbiosis_records.csv"))
    df_symbiosis = df_symbiosis.drop_duplicates(subset=["symbiosis_id"])
    df_symbiosis = detect_and_cap_outliers(df_symbiosis, ["annual_volume_tons", "transport_cost_usd", "net_economic_benefit_usd"])
    df_symbiosis.to_sql("symbiosis_transactions", conn, if_exists="replace", index=False)
    df_symbiosis.to_csv(os.path.join(DATA_PROCESSED_DIR, "symbiosis_transactions_cleaned.csv"), index=False)
    
    # 6. Ingest & Process Processing Economics
    print("[6/10] Integrating Processing Economics Profiles...")
    df_economics = pd.read_csv(os.path.join(DATA_SYNTH_DIR, "processing_economics.csv"))
    df_economics.to_sql("processing_economics", conn, if_exists="replace", index=False)
    df_economics.to_csv(os.path.join(DATA_PROCESSED_DIR, "processing_economics_cleaned.csv"), index=False)
    
    # 7. Ingest & Process Scrap Market Prices
    print("[7/10] Integrating Scrap Market Prices...")
    df_prices = pd.read_csv(os.path.join(DATA_SYNTH_DIR, "scrap_market_prices.csv"))
    df_prices["date"] = pd.to_datetime(df_prices["date"])
    df_prices = df_prices.sort_values(by="date")
    df_prices.to_sql("scrap_prices", conn, if_exists="replace", index=False)
    df_prices.to_csv(os.path.join(DATA_PROCESSED_DIR, "scrap_prices_cleaned.csv"), index=False)
    
    # 8. Ingest & Process Digital Twin Sensor Telemetry
    print("[8/10] Integrating Digital Twin Telemetry Readings...")
    df_telemetry = pd.read_csv(os.path.join(DATA_SYNTH_DIR, "industrial_energy_readings.csv"))
    df_telemetry["timestamp"] = pd.to_datetime(df_telemetry["timestamp"])
    df_telemetry.to_sql("digital_twin_telemetry", conn, if_exists="replace", index=False)
    df_telemetry.to_csv(os.path.join(DATA_PROCESSED_DIR, "digital_twin_telemetry_cleaned.csv"), index=False)
    
    # 9. Ingest Logistics & Simulation Scenarios
    print("[9/10] Integrating Logistics Routes & Simulation Scenarios...")
    df_logistics = pd.read_csv(os.path.join(DATA_SYNTH_DIR, "transportation_costs.csv"))
    df_logistics.to_sql("transportation_logistics", conn, if_exists="replace", index=False)
    
    df_scenarios = pd.read_csv(os.path.join(DATA_SYNTH_DIR, "simulation_scenarios.csv"))
    df_scenarios.to_sql("simulation_scenarios", conn, if_exists="replace", index=False)
    
    # Ingest Real Benchmark Data
    df_wb = pd.read_csv(os.path.join(DATA_RAW_DIR, "world_bank_waste_benchmarks.csv"))
    df_wb.to_sql("benchmark_world_bank", conn, if_exists="replace", index=False)
    
    df_cpcb = pd.read_csv(os.path.join(DATA_RAW_DIR, "cpcb_industrial_waste_stats.csv"))
    df_cpcb.to_sql("benchmark_cpcb_india", conn, if_exists="replace", index=False)
    
    df_isdata = pd.read_csv(os.path.join(DATA_RAW_DIR, "isdata_documented_symbiosis.csv"))
    df_isdata.to_sql("benchmark_isdata_symbiosis", conn, if_exists="replace", index=False)
    
    # 10. Construct Integrated Unified Database Views
    print("[10/10] Building Unified SQL Analytics Views...")
    cursor = conn.cursor()
    
    cursor.execute("""
    CREATE VIEW IF NOT EXISTS v_factory_waste_overview AS
    SELECT 
        w.waste_batch_id,
        w.generator_factory_id,
        f.factory_name,
        f.industry_sector,
        f.cluster_location,
        f.latitude,
        f.longitude,
        f.annual_production_capacity_tons,
        f.iso14001_certified,
        w.standard_material_id,
        w.standard_material_name,
        w.material_category,
        w.quantity_available_tons,
        w.purity_pct,
        w.contamination_pct,
        w.moisture_content_pct,
        w.current_disposal_method,
        w.disposal_cost_usd_per_ton,
        w.total_disposal_cost_usd,
        w.log_date
    FROM waste_records w
    JOIN factories f ON w.generator_factory_id = f.factory_id;
    """)
    
    cursor.execute("""
    CREATE VIEW IF NOT EXISTS v_symbiosis_enriched AS
    SELECT 
        s.symbiosis_id,
        s.supplier_factory_id,
        s.supplier_name,
        s.supplier_industry,
        sf.cluster_location AS supplier_cluster,
        sf.latitude AS supplier_lat,
        sf.longitude AS supplier_lon,
        s.consumer_factory_id,
        s.consumer_name,
        s.consumer_industry,
        cf.cluster_location AS consumer_cluster,
        cf.latitude AS consumer_lat,
        cf.longitude AS consumer_lon,
        s.material_name,
        s.annual_volume_tons,
        s.unit_price_usd_ton,
        s.gross_transaction_usd,
        s.distance_km,
        s.transport_cost_usd,
        s.processing_cost_usd,
        s.net_economic_benefit_usd,
        s.co2_abatement_tons,
        s.verification_status,
        s.exchange_agreement_type,
        s.timestamp
    FROM symbiosis_transactions s
    JOIN factories sf ON s.supplier_factory_id = sf.factory_id
    JOIN factories cf ON s.consumer_factory_id = cf.factory_id;
    """)
    
    conn.commit()
    conn.close()
    
    print("=" * 60)
    print(f"DATABASE READY: Unified SQLite database successfully populated at:\n{DB_PATH}")
    print("=" * 60)

if __name__ == "__main__":
    run_data_integration()

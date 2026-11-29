"""
Unit Tests for WASTE2WEALTH 4.0 Data Pipeline
Tests material standardization, unit conversions, outlier handling, and database integrity.
"""

import os
import sqlite3
import pytest
import pandas as pd
from modules.data_cleaning import (
    standardize_material_name,
    convert_units_to_metric_tons,
    detect_and_cap_outliers,
    clean_waste_dataframe
)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(BASE_DIR, "database", "waste2wealth.db")

def test_material_standardization():
    """Verifies that heterogeneous material names map cleanly to canonical IDs."""
    test_cases = [
        ("High Density Polyethylene", "MAT-POLY-HDPE", "HDPE"),
        ("hdpe regrind", "MAT-POLY-HDPE", "HDPE"),
        ("Polyethylene Terephthalate", "MAT-POLY-PET", "PET"),
        ("rpet bottles", "MAT-POLY-PET", "PET"),
        ("Aluminium Scrap", "MAT-MET-ALUM", "Aluminium Scrap"),
        ("cast aluminum turning", "MAT-MET-ALUM", "Aluminium Scrap"),
        ("copper wire scrap", "MAT-MET-COPP", "Copper Offcuts"),
        ("ground granulated blast furnace slag", "MAT-MIN-SLAG", "Blast Furnace Slag"),
        ("class f fly ash", "MAT-MIN-ASHF", "Fly Ash (Class F)"),
        ("heavy melting steel scrap", "MAT-MET-FE01", "Heavy Melting Steel Scrap"),
        ("old corrugated containers", "MAT-FIB-OCC", "Corrugated Cardboard OCC"),
        ("cotton comber noil", "MAT-FIB-COTT", "Cotton Comber Noil"),
        ("spent brewers grain", "MAT-BIO-SPGR", "Spent Brewers Grain"),
        ("spent ethanol solvents", "MAT-CHM-SLVT", "Spent Ethanol Solvents")
    ]
    for raw, expected_id, expected_name in test_cases:
        m_id, name, cat = standardize_material_name(raw)
        assert m_id == expected_id, f"Failed ID match for {raw}: got {m_id}, expected {expected_id}"
        assert name == expected_name, f"Failed Name match for {raw}: got {name}, expected {expected_name}"

def test_unit_conversion():
    """Verifies precision unit conversions to metric tons."""
    assert convert_units_to_metric_tons(1000, "kg") == 1.0
    assert convert_units_to_metric_tons(500, "kg") == 0.5
    assert convert_units_to_metric_tons(2204.62, "lbs") == pytest.approx(1.0, rel=1e-3)
    assert convert_units_to_metric_tons(25.5, "tons") == 25.5

def test_outlier_detection_and_capping():
    """Verifies IQR-based winsorization and flagging."""
    df = pd.DataFrame({
        "volume": [10, 12, 11, 13, 12, 11, 14, 10, 12, 1000] # 1000 is obvious outlier
    })
    df_capped = detect_and_cap_outliers(df, ["volume"], factor=2.5)
    assert df_capped["is_outlier_flagged"].iloc[-1] == True
    assert df_capped["volume"].iloc[-1] < 100 # Capped down from 1000

def test_sqlite_database_tables():
    """Verifies that the SQLite database has all required tables and non-zero records."""
    assert os.path.exists(DB_PATH), f"Database not found at {DB_PATH}"
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    expected_tables = [
        "factories", "material_properties", "waste_records", 
        "transformation_pathways", "symbiosis_transactions", 
        "processing_economics", "scrap_prices", "digital_twin_telemetry"
    ]
    for tbl in expected_tables:
        cursor.execute(f"SELECT COUNT(*) FROM {tbl}")
        count = cursor.fetchone()[0]
        assert count > 0, f"Table {tbl} is empty!"
    conn.close()

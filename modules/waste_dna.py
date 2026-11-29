"""
WASTE2WEALTH 4.0 - Industrial Waste DNA Engine
Profiles physical, chemical, and thermodynamic material properties,
computes industrial compatibility scores, and determines optimal valorization pathways.
"""

import os
import sys
import sqlite3
import pandas as pd
import numpy as np

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from modules.data_cleaning import standardize_material_name, MATERIAL_TAXONOMY

DB_PATH = os.path.join(PROJECT_ROOT, "database", "waste2wealth.db")

def get_material_catalog() -> pd.DataFrame:
    """Retrieves all standard technical material profiles from SQLite."""
    conn = sqlite3.connect(DB_PATH)
    df = pd.read_sql_query("SELECT * FROM material_properties ORDER BY material_name", conn)
    conn.close()
    return df

def get_transformation_pathways_for_material(canonical_name: str) -> pd.DataFrame:
    """Finds all pre-mapped industrial valorization routes for a material."""
    conn = sqlite3.connect(DB_PATH)
    query = """
    SELECT * FROM transformation_pathways 
    WHERE source_material LIKE ? OR target_product_application LIKE ?
    ORDER BY process_yield_pct DESC
    """
    df = pd.read_sql_query(query, conn, params=[f"%{canonical_name}%", f"%{canonical_name}%"])
    conn.close()
    return df

def calculate_dna_compatibility_score(
    material_name: str,
    target_industry: str,
    purity_pct: float,
    moisture_pct: float,
    contamination_pct: float,
    is_hazardous: str = "No"
) -> dict:
    """
    Calculates the compatibility score (0-100) of a waste stream for a target industrial sector.
    Evaluates:
    - Base physical/chemical alignment (40%)
    - Purity and contamination penalty (30%)
    - Moisture penalty based on thermal/mechanical tolerance (15%)
    - Hazard compliance penalty (15%)
    """
    mat_id, canonical_name, category = standardize_material_name(material_name)
    
    # Base compatibility matrix between Material Category and Target Industry
    industry_category_matrix = {
        "Cement Manufacturing": {
            "Mineral Byproducts": 98.0,
            "Ferrous Metals": 65.0,
            "Polymers": 70.0, # Alternative fuel (AFR)
            "Textile Fibers": 60.0,
            "Chemical Solvents": 75.0, # Co-processing
            "Organic Biomass": 65.0,
            "Non-Ferrous Metals": 20.0
        },
        "Steel Manufacturing": {
            "Ferrous Metals": 98.0,
            "Mineral Byproducts": 75.0,
            "Non-Ferrous Metals": 40.0,
            "Polymers": 45.0, # Carbon injecting agent
            "Chemical Solvents": 10.0,
            "Textile Fibers": 10.0,
            "Organic Biomass": 30.0
        },
        "Automobile Manufacturing": {
            "Non-Ferrous Metals": 95.0,
            "Ferrous Metals": 92.0,
            "Polymers": 88.0,
            "Textile Fibers": 72.0, # Sound insulation / interiors
            "Mineral Byproducts": 15.0,
            "Chemical Solvents": 30.0,
            "Organic Biomass": 10.0
        },
        "Plastic Manufacturing": {
            "Polymers": 98.0,
            "Chemical Solvents": 70.0,
            "Textile Fibers": 50.0,
            "Non-Ferrous Metals": 5.0,
            "Ferrous Metals": 5.0,
            "Mineral Byproducts": 40.0, # Calcium carbonate / talc filler
            "Organic Biomass": 25.0
        },
        "Textile Manufacturing": {
            "Textile Fibers": 95.0,
            "Polymers": 85.0, # PET bottle recycling into polyester fiber
            "Organic Biomass": 35.0,
            "Chemical Solvents": 20.0,
            "Ferrous Metals": 5.0,
            "Non-Ferrous Metals": 5.0,
            "Mineral Byproducts": 5.0
        },
        "Paper Manufacturing": {
            "Fibrous Materials": 98.0,
            "Textile Fibers": 82.0, # Cotton rag pulp
            "Mineral Byproducts": 45.0, # Coating filler
            "Organic Biomass": 50.0,
            "Polymers": 10.0,
            "Chemical Solvents": 15.0,
            "Ferrous Metals": 5.0
        },
        "Chemical Manufacturing": {
            "Chemical Solvents": 96.0,
            "Organic Biomass": 84.0, # Biorefinery / fermentation
            "Polymers": 65.0, # Chemical pyrolysis
            "Mineral Byproducts": 50.0,
            "Non-Ferrous Metals": 30.0,
            "Ferrous Metals": 15.0,
            "Textile Fibers": 25.0
        },
        "Food Processing": {
            "Organic Biomass": 90.0, # Animal feed / processing
            "Fibrous Materials": 20.0,
            "Polymers": 5.0,
            "Chemical Solvents": 0.0,
            "Ferrous Metals": 0.0,
            "Non-Ferrous Metals": 0.0,
            "Mineral Byproducts": 5.0
        },
        "Electronics Manufacturing": {
            "Non-Ferrous Metals": 96.0, # High purity copper / aluminum
            "Polymers": 75.0, # Engineering resins
            "Ferrous Metals": 40.0,
            "Chemical Solvents": 65.0, # Cleaning solvents
            "Mineral Byproducts": 10.0,
            "Textile Fibers": 5.0,
            "Organic Biomass": 0.0
        }
    }
    
    # 1. Base Sector Score (Weight: 40%)
    sector_rules = industry_category_matrix.get(target_industry, {})
    base_score = sector_rules.get(category, 30.0)
    
    # 2. Purity & Contamination Component (Weight: 30%)
    # Purity benchmark: 90% is normal.
    purity_factor = min(1.0, max(0.2, (purity_pct - contamination_pct * 0.5) / 100.0))
    purity_component = 100.0 * purity_factor
    
    # 3. Moisture Component (Weight: 15%)
    # Minerals and organics tolerate moisture; polymers and metals heavily penalized
    if category in ["Polymers", "Ferrous Metals", "Non-Ferrous Metals"]:
        moisture_component = max(0.0, 100.0 - moisture_pct * 12.0)
    elif category in ["Organic Biomass", "Fibrous Materials"]:
        moisture_component = max(30.0, 100.0 - moisture_pct * 2.5)
    else:
        moisture_component = max(20.0, 100.0 - moisture_pct * 4.0)
        
    # 4. Hazard Compliance Component (Weight: 15%)
    if is_hazardous.lower() in ["yes", "true", "1"]:
        if target_industry in ["Cement Manufacturing", "Chemical Manufacturing"]:
            hazard_component = 75.0 # Co-processing kilns can handle hazardous fractions legally
        else:
            hazard_component = 15.0 # Heavily penalized for standard manufacturing
    else:
        hazard_component = 100.0
        
    # Weighted Composite Compatibility
    composite_score = round(
        0.40 * base_score + 
        0.30 * purity_component + 
        0.15 * moisture_component + 
        0.15 * hazard_component, 
        1
    )
    composite_score = min(100.0, max(5.0, composite_score))
    
    # Grade Classification
    if composite_score >= 80.0:
        grade = "Grade A: Direct Industrial Feed / High Compatibility"
        recommendation = "Direct re-utilization or minimal pre-conditioning required. Immediate circular substitution feasible."
    elif composite_score >= 60.0:
        grade = "Grade B: Viable with Mechanical / Chemical Processing"
        recommendation = "Secondary processing (shredding, de-watering, granulation or magnetic separation) required before re-use."
    else:
        grade = "Grade C: High Processing Barrier / Co-Processing Only"
        recommendation = "Requires intensive thermal valorization, energy recovery (AFR), or specialized refining."
        
    return {
        "material_name": canonical_name,
        "standard_material_id": mat_id,
        "category": category,
        "target_industry": target_industry,
        "composite_compatibility_score": composite_score,
        "grade": grade,
        "recommendation": recommendation,
        "component_breakdown": {
            "base_chemical_physical_match": round(base_score, 1),
            "purity_contamination_factor": round(purity_component, 1),
            "moisture_tolerance_factor": round(moisture_component, 1),
            "hazard_compliance_factor": round(hazard_component, 1)
        }
    }

"""
WASTE2WEALTH 4.0 - Data Cleaning & Material Standardization Engine
Handles missing values, deduplication, unit conversions, outlier bounds,
and canonical material taxonomy mapping.
"""

import re
import numpy as np
import pandas as pd

# Canonical Material Taxonomy Dictionary
MATERIAL_TAXONOMY = {
    "MAT-POLY-HDPE": {
        "canonical_name": "HDPE",
        "category": "Polymers",
        "aliases": [
            "hdpe", "high density polyethylene", "high-density polyethylene", 
            "pe-hd", "hdpe regrind", "hdpe flake", "hdpe bottles", "polyethylene high density"
        ],
        "default_density": 0.95,
        "default_melt_c": 130.0,
        "default_purity": 92.0
    },
    "MAT-POLY-PET": {
        "canonical_name": "PET",
        "category": "Polymers",
        "aliases": [
            "pet", "polyethylene terephthalate", "pet flakes", "pet bottle scrap",
            "recycled pet", "rpet", "pet regrind"
        ],
        "default_density": 1.38,
        "default_melt_c": 260.0,
        "default_purity": 89.0
    },
    "MAT-POLY-PP": {
        "canonical_name": "PP",
        "category": "Polymers",
        "aliases": [
            "pp", "polypropylene", "pp regrind", "polypropylene scrap", 
            "pp copolymer", "pp homopolymer"
        ],
        "default_density": 0.90,
        "default_melt_c": 165.0,
        "default_purity": 91.0
    },
    "MAT-MET-ALUM": {
        "canonical_name": "Aluminium Scrap",
        "category": "Non-Ferrous Metals",
        "aliases": [
            "aluminium scrap", "aluminum scrap", "aluminium", "aluminum", "alu scrap",
            "al 6061", "al scrap", "cast aluminum", "aluminum turning", "aluminium offcuts"
        ],
        "default_density": 2.70,
        "default_melt_c": 660.0,
        "default_purity": 95.0
    },
    "MAT-MET-COPP": {
        "canonical_name": "Copper Offcuts",
        "category": "Non-Ferrous Metals",
        "aliases": [
            "copper offcuts", "copper scrap", "copper", "cu scrap", "copper wire",
            "heavy copper", "millberry copper", "berry copper"
        ],
        "default_density": 8.96,
        "default_melt_c": 1084.0,
        "default_purity": 98.0
    },
    "MAT-MIN-SLAG": {
        "canonical_name": "Blast Furnace Slag",
        "category": "Mineral Byproducts",
        "aliases": [
            "blast furnace slag", "slag", "ggbs", "ground granulated blast furnace slag",
            "granulated slag", "steel slag", "metallurgical slag"
        ],
        "default_density": 2.85,
        "default_melt_c": 1350.0,
        "default_purity": 94.0
    },
    "MAT-MIN-ASHF": {
        "canonical_name": "Fly Ash (Class F)",
        "category": "Mineral Byproducts",
        "aliases": [
            "fly ash (class f)", "fly ash", "pulverized fly ash", "pfa", 
            "class f fly ash", "coal fly ash", "thermal ash"
        ],
        "default_density": 2.20,
        "default_melt_c": 1400.0,
        "default_purity": 90.0
    },
    "MAT-MET-FE01": {
        "canonical_name": "Heavy Melting Steel Scrap",
        "category": "Ferrous Metals",
        "aliases": [
            "heavy melting steel scrap", "steel scrap", "hms", "hms 1", "hms 2",
            "shredded steel", "iron scrap", "ferrous scrap", "steel turnings"
        ],
        "default_density": 7.85,
        "default_melt_c": 1510.0,
        "default_purity": 96.0
    },
    "MAT-FIB-OCC": {
        "canonical_name": "Corrugated Cardboard OCC",
        "category": "Fibrous Materials",
        "aliases": [
            "corrugated cardboard occ", "cardboard", "occ", "old corrugated containers",
            "corrugated scrap", "waste paper", "kraft scrap", "paperboard"
        ],
        "default_density": 0.65,
        "default_melt_c": 220.0,
        "default_purity": 88.0
    },
    "MAT-FIB-COTT": {
        "canonical_name": "Cotton Comber Noil",
        "category": "Textile Fibers",
        "aliases": [
            "cotton comber noil", "textile waste", "cotton waste", "yarn waste",
            "fabric clippings", "comber noil", "shoddy fiber"
        ],
        "default_density": 1.54,
        "default_melt_c": 240.0,
        "default_purity": 93.0
    },
    "MAT-BIO-SPGR": {
        "canonical_name": "Spent Brewers Grain",
        "category": "Organic Biomass",
        "aliases": [
            "spent brewers grain", "brewers grain", "spent grain", "brewery waste",
            "malt residue", "distillers grain", "organic spent grain"
        ],
        "default_density": 0.85,
        "default_melt_c": 180.0,
        "default_purity": 85.0
    },
    "MAT-CHM-SLVT": {
        "canonical_name": "Spent Ethanol Solvents",
        "category": "Chemical Solvents",
        "aliases": [
            "spent ethanol solvents", "spent solvents", "solvent waste", "ethanol waste",
            "reclaimed solvent", "industrial ethanol residue", "spent wash solvent"
        ],
        "default_density": 0.79,
        "default_melt_c": 78.4,
        "default_purity": 78.0
    }
}

def standardize_material_name(raw_name: str) -> tuple[str, str, str]:
    """
    Standardizes raw, heterogeneous material strings into a canonical taxonomy tuple:
    (standard_id, canonical_name, category).
    Uses regex boundary matching and alias normalization.
    """
    if not isinstance(raw_name, str) or not raw_name.strip():
        return ("MAT-GEN-UNK", "Unclassified Material", "General Industrial")
        
    cleaned = raw_name.strip().lower()
    cleaned = re.sub(r'[\(\)\[\],_\-\/]', ' ', cleaned)
    cleaned = ' '.join(cleaned.split())

    for mat_id, info in MATERIAL_TAXONOMY.items():
        # Direct check canonical with word boundary
        canon_pattern = r'\b' + re.escape(info["canonical_name"].lower()) + r'\b'
        if re.search(canon_pattern, cleaned):
            return (mat_id, info["canonical_name"], info["category"])
        # Check aliases with word boundary matching
        # Sort aliases by length descending so longer phrases match first
        sorted_aliases = sorted(info["aliases"], key=len, reverse=True)
        for alias in sorted_aliases:
            pattern = r'\b' + re.escape(alias.lower()) + r'\b'
            if re.search(pattern, cleaned):
                return (mat_id, info["canonical_name"], info["category"])

    # Fallback to closest heuristic
    if "plastic" in cleaned or "polymer" in cleaned:
        return ("MAT-POLY-HDPE", "HDPE", "Polymers")
    elif "metal" in cleaned or "steel" in cleaned or "iron" in cleaned:
        return ("MAT-MET-FE01", "Heavy Melting Steel Scrap", "Ferrous Metals")
    elif "fiber" in cleaned or "textile" in cleaned:
        return ("MAT-FIB-COTT", "Cotton Comber Noil", "Textile Fibers")
    elif "ash" in cleaned:
        return ("MAT-MIN-ASHF", "Fly Ash (Class F)", "Mineral Byproducts")
        
    return ("MAT-GEN-MISC", raw_name.title(), "Industrial Miscellaneous")

def convert_units_to_metric_tons(value: float, unit: str = "tons") -> float:
    """Converts diverse measurement units (kg, lbs, metric tons) to metric tons."""
    if pd.isna(value) or value is None:
        return 0.0
    u = str(unit).strip().lower()
    val = float(value)
    if u in ["kg", "kilogram", "kilograms"]:
        return round(val / 1000.0, 4)
    elif u in ["lb", "lbs", "pound", "pounds"]:
        return round(val * 0.000453592, 4)
    elif u in ["g", "grams"]:
        return round(val / 1000000.0, 6)
    return round(val, 4)

def detect_and_cap_outliers(df: pd.DataFrame, numeric_columns: list[str], factor: float = 2.5) -> pd.DataFrame:
    """
    Detects outliers using interquartile range (IQR) and applies soft bounding (winsorization).
    Adds an outlier flag column if any value was capped.
    """
    df_clean = df.copy()
    df_clean["is_outlier_flagged"] = False
    
    for col in numeric_columns:
        if col in df_clean.columns and pd.api.types.is_numeric_dtype(df_clean[col]):
            q1 = df_clean[col].quantile(0.25)
            q3 = df_clean[col].quantile(0.75)
            iqr = q3 - q1
            if iqr > 0:
                lower_bound = max(0.0, q1 - factor * iqr)
                upper_bound = q3 + factor * iqr
                
                outlier_mask = (df_clean[col] < lower_bound) | (df_clean[col] > upper_bound)
                if outlier_mask.any():
                    df_clean.loc[outlier_mask, "is_outlier_flagged"] = True
                    df_clean[col] = df_clean[col].clip(lower=lower_bound, upper=upper_bound)
                    
    return df_clean

def clean_waste_dataframe(df: pd.DataFrame) -> pd.DataFrame:
    """Standardizes, validates, and cleans the industrial waste records dataframe."""
    df_clean = df.copy()
    
    # 1. Deduplication
    if "waste_batch_id" in df_clean.columns:
        df_clean = df_clean.drop_duplicates(subset=["waste_batch_id"])
    else:
        df_clean = df_clean.drop_duplicates()
        
    # 2. Material Name Standardization
    std_tuples = [standardize_material_name(x) for x in df_clean["material_name"]]
    df_clean["standard_material_id"] = [t[0] for t in std_tuples]
    df_clean["standard_material_name"] = [t[1] for t in std_tuples]
    df_clean["material_category"] = [t[2] for t in std_tuples]
    
    # 3. Missing Value Handling
    df_clean["purity_pct"] = df_clean["purity_pct"].fillna(88.0).clip(40.0, 100.0)
    df_clean["contamination_pct"] = 100.0 - df_clean["purity_pct"]
    df_clean["moisture_content_pct"] = df_clean["moisture_content_pct"].fillna(2.0).clip(0.0, 60.0)
    df_clean["quantity_available_tons"] = df_clean["quantity_available_tons"].fillna(10.0).clip(lower=0.5)
    df_clean["disposal_cost_usd_per_ton"] = df_clean["disposal_cost_usd_per_ton"].fillna(35.0).clip(lower=5.0)
    
    # 4. Outlier Capping
    df_clean = detect_and_cap_outliers(df_clean, ["quantity_available_tons", "disposal_cost_usd_per_ton"])
    
    # 5. Derived Metrics
    df_clean["total_disposal_cost_usd"] = (df_clean["quantity_available_tons"] * df_clean["disposal_cost_usd_per_ton"]).round(2)
    
    return df_clean

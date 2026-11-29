# WASTE2WEALTH 4.0: Dataset Documentation & Data Dictionary

This document details the complete data catalog for the WASTE2WEALTH 4.0 platform, including schema definitions, measurement units, data origins, real-world benchmarks, and synthetic modeling methodology.

---

## 1. Provenance Summary Table

| Dataset Filename | Source / Benchmark Authority | Classification | Record Count | Primary Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `world_bank_waste_benchmarks.csv` | World Bank "What a Waste 2.0" | Real Benchmark | 6 Countries | Macroeconomic waste generation & recycling benchmarks |
| `cpcb_industrial_waste_stats.csv` | Central Pollution Control Board (CPCB) India | Real Benchmark | 8 Sectors | Hazardous and non-hazardous industrial sector statistics |
| `isdata_documented_symbiosis.csv` | ISDATA & Kalundborg Symbiosis | Curated Technical | 5 Exchanges | Documented, empirically verified real-world symbiosis cases |
| `factory_profiles.csv` | Synthetically Modeled | Synthetic Industrial | 150 Factories | Plant capacities, power demand, locations, ISO 14001 status |
| `material_properties.csv` | Ashby Charts & Plastics Europe | Curated Technical | 60 Profiles | Densities, melting points, calorific values, carbon factors |
| `industrial_waste_records.csv` | Synthetically Modeled | Synthetic Industrial | 1,200 Batches | Batch logs of purity %, moisture %, quantity, disposal costs |
| `waste_transformation_mapping.csv`| EU BAT Reference Guidelines | Curated Technical | 80 Pathways | Yield %, energy kWh/ton, secondary treatment techniques |
| `industrial_symbiosis_records.csv` | Synthetically Modeled | Synthetic Industrial | 600 Trades | Bilateral exchanges, distance, freight cost, net wealth |
| `processing_economics.csv` | Synthetically Modeled | Synthetic Industrial | 300 Profiles | CAPEX amortization, labor, electricity OPEX per ton |
| `scrap_market_prices.csv` | LME & Scrap Register Benchmarks | Synthetic Industrial | 1,000 Quotes | Historical 24-month regional scrap price time series |
| `industrial_energy_readings.csv` | Synthetically Modeled (IoT) | Synthetic Telemetry | 1,500 Readings| Hourly SCADA power, power factor, core temp, scrap rate |
| `transportation_costs.csv` | Logistics Freight Tariff Models | Synthetic Industrial | 400 Routes | Transit distance, transport modes, ton-km freight rates |
| `simulation_scenarios.csv` | Curated Policy Frameworks | Simulation Profiles | 50 Scenarios | Calibrated multipliers for what-if stress testing |

---

## 2. Detailed Dataset Schema Dictionaries

### 2.1 `factory_profiles.csv`
- `factory_id` (String, PK): Unique facility identifier (`FACT-001` to `FACT-150`).
- `factory_name` (String): Industrial plant operating entity name.
- `industry_sector` (String): One of 9 major sectors (Steel, Automobile, Food, Textile, Plastic, Paper, Electronics, Chemical, Cement).
- `cluster_location` (String): Regional industrial hub (e.g., "Western Automotive & Chem Belt", "Eastern Steel & Metallurgical Arc").
- `latitude`, `longitude` (Float): Geographic coordinates for spatial proximity calculations.
- `annual_production_capacity_tons` (Float): Annual finished production capacity in metric tons (5,000 to 250,000 tons).
- `power_demand_mw` (Float): Base connected electrical load in Megawatts (MW).
- `grid_reliability_pct` (Float): Percentage of grid power availability (92.0% to 99.8%).
- `iso14001_certified` (Boolean): Environmental management certification status (True/False).
- `primary_waste_stream` (String): Predominant industrial byproduct generated.
- `primary_input_stream` (String): Primary raw commodity consumed.

### 2.2 `material_properties.csv`
- `material_id` (String, PK): Standard material code with quality suffix (e.g., `MAT-POLY-HDPE-REG`).
- `material_name` (String): Descriptive material variant name (e.g., "HDPE (Regrind)").
- `base_material` (String): Canonical material classification (HDPE, PET, PP, Aluminium Scrap, etc.).
- `category` (String): Macro category (Polymers, Ferrous Metals, Non-Ferrous Metals, Mineral Byproducts, etc.).
- `density_g_cm3` (Float): Specific gravity in grams per cubic centimeter ($g/cm^3$).
- `melting_temperature_c` (Float): Melting point in degrees Celsius ($^\circ C$).
- `calorific_value_mj_kg` (Float): Lower heating value in Megajoules per kilogram ($MJ/kg$).
- `nominal_purity_pct` (Float): Baseline purity grade percentage (50% to 99%).
- `avg_contamination_pct` (Float): Average foreign impurity percentage ($100 - Purity$).
- `typical_moisture_pct` (Float): Baseline water content percentage (0.1% to 14.0%).
- `is_hazardous` (String): Legal hazardous material flag ("Yes" / "No").
- `embodied_carbon_kg_co2_kg` (Float): Virgin manufacturing carbon footprint ($kg\ CO_2\ per\ kg$).
- `virgin_market_ref_usd_ton` (Float): Virgin commodity market benchmark price ($\$/ton$).

### 2.3 `industrial_waste_records.csv`
- `waste_batch_id` (String, PK): Unique batch serial code (`WB-00001` to `WB-01200`).
- `generator_factory_id` (String, FK): Source factory identifier.
- `standard_material_name` (String): Normalized material name.
- `quantity_available_tons` (Float): Mass of waste generated in metric tons (5.0 to 180.0 tons).
- `generation_frequency` (String): Dispatch cycle ("Continuous Daily", "Weekly Batch", etc.).
- `purity_pct`, `contamination_pct`, `moisture_content_pct` (Float): Specific laboratory assay attributes.
- `current_disposal_method` (String): Default baseline disposal route ("Direct Landfill", "Open Storage Yard", etc.).
- `disposal_cost_usd_per_ton` (Float): Tipping fee paid per ton for landfill hauling ($\$22\ to\ \$58/ton$).
- `total_disposal_cost_usd` (Float): Total baseline waste disposal outlay.

### 2.4 `industrial_symbiosis_records.csv`
- `symbiosis_id` (String, PK): Exchange transaction record code (`SYM-00001` to `SYM-00600`).
- `supplier_factory_id`, `consumer_factory_id` (String, FK): Bipartite factory trading nodes.
- `material_name` (String): Exchanged material stream.
- `annual_volume_tons` (Float): Annual contracted resource volume in tons (25.0 to 1,800.0 tons).
- `unit_price_usd_ton` (Float): Agreed trade clearing price per ton.
- `distance_km` (Float): Haversine transit distance between plant clusters.
- `transport_cost_usd` (Float): Reverse logistics freight outlay ($Volume \times Distance \times \$0.11/ton-km$).
- `processing_cost_usd` (Float): Secondary reconditioning expenditure.
- `net_economic_benefit_usd` (Float): Economic wealth created relative to virgin baseline.
- `co2_abatement_tons` (Float): Avoided Scope 3 greenhouse gas emissions.
- `verification_status` (String): "Verified Historical" (65%) or "Algorithm Matched" (35%).

### 2.5 `industrial_energy_readings.csv`
- `sensor_reading_id` (String, PK): Unique telemetry event code (`SEN-000001` to `SEN-001500`).
- `factory_id` (String, FK): Monitored digital twin factory.
- `timestamp` (Timestamp): Hourly chronological logging time.
- `machine_operating_status` (String): State ("Running", "Idle", "Maintenance").
- `active_power_kw` (Float): Real electrical power consumed in Kilowatts ($kW$).
- `power_factor` (Float): Ratio of active to apparent power ($\cos \phi$, 0.72 to 0.99).
- `carbon_emissions_kg_co2_hr` (Float): Grid-tied carbon emission rate ($kg\ CO_2/hour$).
- `real_time_waste_gen_tons_hr` (Float): Real-time scrap generation output rate ($tons/hour$).
- `machine_core_temperature_c` (Float): Thermodynamic core motor temperature ($^\circ C$).
- `vibration_rms_mm_s` (Float): Root Mean Square mechanical vibration ($mm/s$).

---

## 3. Data Integrity & Scientific Grounding
- **Conservation of Mass:** Waste batch tonnages are proportional to factory capacities (sub-5% to 15% of annual plant throughput).
- **Thermodynamic Realism:** Sensor readings correlate power consumption ($kW$) directly with core machine temperatures ($^\circ C$) and vibration levels.
- **Economic Soundness:** Scrap market prices are strictly discounted against virgin commodity ceilings (30% to 75% of virgin price), driven by empirical purity levels and macroeconomic demand indices.

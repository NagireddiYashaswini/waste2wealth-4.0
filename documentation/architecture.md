# WASTE2WEALTH 4.0: System Architecture & Technical Specifications

## 1. High-Level System Architecture

The WASTE2WEALTH 4.0 architecture is structured into four decoupled layers:
1. **Data Ingestion & Synthesis Layer:** Ingests public benchmarks and generates realistic, interconnected industrial datasets.
2. **Data Pipeline & Persistence Layer:** Cleans, deduplicates, standardizes material taxonomies, and stores unified tables in SQLite.
3. **Core Intelligence & Analytics Layer:** Houses the Machine Learning models (Random Forest, K-Means), NetworkX graph engine, Waste DNA scoring, and What-If simulator.
4. **Presentation & Control Layer:** Professional Streamlit dark-themed dashboard presenting 10 specialized intelligence modules.

```mermaid
flowchart TD
    subgraph Data Layer
        A1["Real Benchmarks\n(World Bank, CPCB, ISDATA)"] --> B["Data Integration Pipeline\n(modules/data_integration.py)"]
        A2["Curated Engineering Specs\n(Ashby Charts, BAT Guidelines)"] --> B
        A3["Synthetic Industrial Records\n(10 Interconnected CSVs)"] --> B
        B --> C[("Unified SQLite Database\nwaste2wealth.db")]
    end

    subgraph Intelligence & Modeling Layer
        C --> D1["Waste DNA Engine\n(modules/waste_dna.py)"]
        C --> D2["Opportunity Discovery\n(modules/opportunity_discovery.py)"]
        C --> D3["ML Valuation Engine\n(Random Forest Regressor)"]
        C --> D4["NetworkX Symbiosis Graph\n(Graph Topology & Centrality)"]
        C --> D5["Digital Twin Factory\n(Cyber-Physical Telemetry)"]
        C --> D6["What-If Wealth Simulator\n(modules/wealth_simulator.py)"]
        C --> D7["Linear Greedy Allocator\n(modules/optimization.py)"]
    end

    subgraph Presentation Layer [Streamlit UI Dashboard]
        D1 --> E["1. Executive Overview"]
        D1 --> F["2. Industrial Waste DNA"]
        D2 --> G["3. Opportunity Discovery"]
        D4 --> H["4. Resource Exchange Network"]
        D3 --> I["5. Market Intelligence"]
        D5 --> J["6. Digital Twin Factory"]
        D6 --> K["7. What-If Simulator"]
        C --> L["8. Dataset Explorer"]
        D3 --> M["9. ML Model Performance"]
        C --> N["10. Project Documentation"]
    end
```

---

## 2. Relational Database Schema (SQLite Entity-Relationship)

The unified database `database/waste2wealth.db` consists of normalized tables and enriched analytical SQL views:

```mermaid
erDiagram
    FACTORIES ||--o{ WASTE_RECORDS : generates
    FACTORIES ||--o{ SYMBIOSIS_TRANSACTIONS : supplies
    FACTORIES ||--o{ SYMBIOSIS_TRANSACTIONS : consumes
    FACTORIES ||--o{ DIGITAL_TWIN_TELEMETRY : streams
    MATERIAL_PROPERTIES ||--o{ SCRAP_PRICES : benchmarks
    MATERIAL_PROPERTIES ||--o{ TRANSFORMATION_PATHWAYS : transforms

    FACTORIES {
        string factory_id PK
        string factory_name
        string industry_sector
        string cluster_location
        float latitude
        float longitude
        float annual_production_capacity_tons
        float power_demand_mw
        boolean iso14001_certified
        string primary_waste_stream
        int ai_symbiosis_cluster
    }

    WASTE_RECORDS {
        string waste_batch_id PK
        string generator_factory_id FK
        string standard_material_id
        string standard_material_name
        string material_category
        float quantity_available_tons
        float purity_pct
        float contamination_pct
        float moisture_content_pct
        string current_disposal_method
        float disposal_cost_usd_per_ton
        float total_disposal_cost_usd
    }

    SYMBIOSIS_TRANSACTIONS {
        string symbiosis_id PK
        string supplier_factory_id FK
        string consumer_factory_id FK
        string material_name
        float annual_volume_tons
        float unit_price_usd_ton
        float distance_km
        float transport_cost_usd
        float processing_cost_usd
        float net_economic_benefit_usd
        float co2_abatement_tons
        string verification_status
    }

    DIGITAL_TWIN_TELEMETRY {
        string sensor_reading_id PK
        string factory_id FK
        timestamp timestamp
        string machine_operating_status
        float active_power_kw
        float power_factor
        float carbon_emissions_kg_co2_hr
        float real_time_waste_gen_tons_hr
        float machine_core_temperature_c
    }
```

---

## 3. Machine Learning Pipeline Architecture

The supervised valuation pipeline predicts secondary market price quotations based on multi-dimensional inputs:

```mermaid
flowchart LR
    A["Raw Input Data\n(Virgin Price, Purity, Demand Index, Density, Category)"] --> B["ColumnTransformer"]
    subgraph Preprocessing
        B --> C1["StandardScaler\n(Numerical Features)"]
        B --> C2["OneHotEncoder\n(Categorical: Category, Cluster)"]
    end
    C1 --> D["Feature Matrix (X)"]
    C2 --> D
    D --> E["Random Forest Regressor\n(n_estimators=120, max_depth=12)"]
    E --> F["Predicted Scrap Value ($/Ton)"]
    F --> G["Circular ROI & Net Benefit Calculation"]
```

---

## 4. Execution Workflow

1. User launches Streamlit app: `streamlit run app.py`
2. App initializes SQLite connection and checks database integrity.
3. User selects a module from the sidebar (e.g. **What-If Simulator**).
4. Streamlit queries the indexed SQLite views and executes parameter perturbations through `modules/wealth_simulator.py`.
5. Dynamic Plotly charts and reactive KPI cards update in real time.

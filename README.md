# ♻️ WASTE2WEALTH 4.0
## Autonomous Industrial Resource Optimization and Circular Economy Intelligence Platform

[![Python](https://img.shields.io/badge/Python-3.13+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-1.8.0-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)
[![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Tests](https://img.shields.io/badge/Pytest-12%2F12%20Passing-10B981?style=for-the-badge&logo=pytest&logoColor=white)](https://pytest.org/)

An individual **Industry 4.0** project in the **Artificial Intelligence & Data Science** domain. **WASTE2WEALTH 4.0** is an autonomous industrial platform that discovers hidden economic opportunities in industrial byproducts, enabling cross-industry resource exchanges, predicting secondary material recovery value, simulating cyber-physical digital twins, and stress-testing circular economy scenarios.

> **CRITICAL ARCHITECTURAL BOUNDARY:** This project does **NOT** use Computer Vision. In accordance with industrial data science best practices, all material characterization originates from structured chemical/physical assay records, laboratory properties, SCADA sensor telemetry, and manual data inputs.

---

## 📑 Table of Contents
- [Project Overview](#-project-overview)
- [Key Features & 10 Dashboard Pages](#-key-features--10-dashboard-pages)
- [Machine Learning Performance](#-machine-learning-performance)
- [Datasets & Provenance](#-datasets--provenance)
- [Directory Structure](#-directory-structure)
- [Quick Start & Installation](#-quick-start--installation)
- [Automated Testing](#-automated-testing)
- [Faculty Demonstration Walkthrough (5-Minute Guide)](#-faculty-demonstration-walkthrough-5-minute-guide)
- [Academic Documentation & Viva Voce](#-academic-documentation--viva-voce)

---

## 🌟 Project Overview
Manufacturing industries generate millions of tons of byproducts annually that are hauled to landfills at steep financial and environmental costs. Simultaneously, neighboring industries purchase expensive virgin raw materials.

**WASTE2WEALTH 4.0** solves this through six interconnected engines:
1. **Industrial Waste DNA Engine:** Digital profiling of physical, chemical, and thermodynamic material properties (purity, moisture, contamination, hazard class) to calculate cross-sector compatibility scores ($0\text{--}100$).
2. **AI Opportunity Discovery:** Constraint-based bipartite matchmaking that pairs waste generators with industrial consumers based on distance, volume, processing costs, and net economic benefits.
3. **Market Intelligence & ML Valuation:** Random Forest regression predicting secondary commodity pricing ($/ton) with an $R^2$ of **0.9677**, generating circular balance sheets and venture ROI.
4. **Industrial Digital Twin:** Cyber-physical factory mirror monitoring active power ($kW$), power factor, machine thermal dissipation ($^\circ C$), and real-time scrap generation.
5. **What-If Wealth Simulator (Signature Feature):** Real-time macroeconomic scenario modeling testing production ramp-ups, freight inflation, factory outages, and circular subsidies.
6. **Graph Network Analytics:** NetworkX directed graph modeling of eco-industrial corridors, quantifying network density and degree centrality to identify anchor industrial hubs.

---

## 🖥️ Key Features & 10 Dashboard Pages

| Page | Title | Capabilities |
| :---: | :--- | :--- |
| **1** | **Executive Overview** | Macro surveillance, KPI cards, sector waste generation bars, material stream donut charts, circular wealth waterfall. |
| **2** | **Industrial Waste DNA** | Interactive material DNA profiler, custom batch input, radar breakdown of physical/chemical factors, curated material catalog. |
| **3** | **Opportunity Discovery** | Constraint-based matchmaker, Haversine distance filtering, scatter plot of distance vs net wealth, ranked recommendations table. |
| **4** | **Resource Exchange Network** | NetworkX directed graph visualization (Plotly), topological spring layout, network density, degree centrality anchor hubs. |
| **5** | **Market Intelligence** | Historical 24-month scrap price trends, real-time ML recovery valuation calculator, avoided landfill fee analysis, circular ROI %. |
| **6** | **Digital Twin Factory** | Real-time cyber-physical sensor telemetry, machine status controls, dynamic load adjustments, thermal envelope monitoring, IoT streams. |
| **7** | **What-If Simulator** | Signature decision engine: test +30% production, +20% freight, plant outages, and subsidies with instant circular recalculation. |
| **8** | **Dataset Explorer** | Provenance catalog viewer (`dataset_sources.csv`), live SQLite browser with preview limits and CSV export. |
| **9** | **ML Model Performance** | Benchmark comparison of Random Forest vs Gradient Boosting vs Linear Regression, top feature importances, K-Means silhouette evaluation. |
| **10** | **Project Documentation** | In-app reader for the full 3,000+ word project report, system architecture, presentation slide deck, and 35 viva questions. |

---

## 🤖 Machine Learning Performance

Supervised valuation models were trained on multi-attribute commodity and scrap pricing records using strict 80/20 train/test splitting and end-to-end `Pipeline` encapsulation:

| Algorithm | $R^2$ Score | 5-Fold Cross-Val $R^2$ | Mean Absolute Error (MAE) | Root Mean Squared Error (RMSE) |
| :--- | :---: | :---: | :---: | :---: |
| **Random Forest Regressor (Champion)** | **0.9677** | **0.9632** | **$87.71 / ton** | **$249.71 / ton** |
| Gradient Boosting Regressor | 0.9675 | 0.9610 | $117.10 / ton | $250.68 / ton |
| Linear Regression (Baseline) | 0.8983 | 0.8915 | $238.34 / ton | $443.35 / ton |

- **Unsupervised K-Means Clustering ($k=6$):** Silhouette Score = **0.4046**, Inertia = **158.60** for spatial eco-industrial corridor zoning.

---

## 📦 Datasets & Provenance

The platform integrates **13 datasets** (~5,300 interconnected records) spanning 9 sectors (Steel, Automobile, Food, Textile, Plastic, Paper, Electronics, Chemical, Cement) and 12 material classes:
1. `world_bank_waste_benchmarks.csv` (Real Open Benchmark - World Bank)
2. `cpcb_industrial_waste_stats.csv` (Real Open Benchmark - CPCB India)
3. `isdata_documented_symbiosis.csv` (Curated Reference - ISDATA & Kalundborg Symbiosis)
4. `material_properties.csv` (Curated Reference - Ashby Charts & Plastics Europe)
5. `waste_transformation_mapping.csv` (Curated Reference - EU BAT Reference Guidelines)
6. `factory_profiles.csv` (150 Synthetic Facilities)
7. `industrial_waste_records.csv` (1,200 Synthetic Waste Batch Records)
8. `industrial_symbiosis_records.csv` (600 Synthetic Exchange Transactions)
9. `processing_economics.csv` (300 Synthetic Techno-Economic Profiles)
10. `scrap_market_prices.csv` (1,000 Synthetic Regional Scrap Quotations)
11. `industrial_energy_readings.csv` (1,500 Synthetic Hourly IoT Sensor Telemetry)
12. `transportation_costs.csv` (400 Synthetic Logistics Route Freight Records)
13. `simulation_scenarios.csv` (50 Curated Simulation Stress Templates)

*All sources and classifications are transparently documented in `data/dataset_sources.csv`.*

---

## 📁 Directory Structure

```
WASTE2WEALTH_4.0/
├── app.py                            # Streamlit Application Master Controller
├── requirements.txt                  # Python dependencies
├── README.md                         # Project documentation and guide
│
├── data/
│   ├── raw/                          # Real public benchmarks (World Bank, CPCB, ISDATA)
│   ├── synthetic/                    # 10 synthetic interconnected CSV datasets
│   ├── processed/                    # Cleaned, standardized processed datasets
│   └── dataset_sources.csv           # Complete provenance tracking catalog
│
├── database/
│   └── waste2wealth.db               # Unified SQLite database with indexed tables & views
│
├── modules/
│   ├── data_collection.py            # Data curation & synthetic generation engine
│   ├── data_cleaning.py              # Regex taxonomy standardizer, unit converter & IQR capper
│   ├── data_integration.py           # Multi-source SQLite integration pipeline
│   ├── waste_dna.py                  # Material DNA profiler & compatibility engine
│   ├── opportunity_discovery.py      # Bipartite matching & NetworkX graph engine
│   ├── market_intelligence.py        # ML-based valuation & circular ROI engine
│   ├── digital_twin.py               # Cyber-physical factory telemetry simulator
│   ├── wealth_simulator.py           # Signature What-If simulation engine
│   └── optimization.py               # Linear greedy resource allocation optimizer
│
├── models/
│   ├── train_models.py               # Training script for Random Forest, GBM, Linear & K-Means
│   ├── model_evaluation.py           # Online inference & evaluation utilities
│   └── saved_models/
│       ├── scrap_value_regressor.joblib   # Serialized champion Random Forest model
│       ├── factory_clusterer.joblib       # Serialized K-Means pipeline
│       └── model_metrics.json             # Empirical evaluation metrics & feature importances
│
├── dashboard/
│   ├── overview.py                   # Page 1: Executive Overview & Macro KPIs
│   ├── waste_dna_page.py             # Page 2: Industrial Waste DNA & Profiler
│   ├── opportunity_page.py           # Page 3: Cross-Industry Opportunity Discovery
│   ├── network_page.py               # Page 4: Resource Exchange Network (NetworkX)
│   ├── market_page.py                # Page 5: Market Intelligence & Valuation
│   ├── digital_twin_page.py          # Page 6: Digital Twin Factory Telemetry
│   ├── simulator_page.py             # Page 7: What-If Wealth Simulator
│   ├── dataset_page.py               # Page 8: Dataset Explorer & Table Browser
│   ├── model_performance.py          # Page 9: Machine Learning Model Performance
│   └── documentation_page.py         # Page 10: In-App Project Documentation Reader
│
├── tests/
│   ├── test_data_pipeline.py         # Pipeline, standardization & SQLite tests
│   ├── test_models.py                # ML models, inference & metric tests
│   └── test_simulator.py             # What-If simulator & mass-balance tests
│
└── documentation/
    ├── project_report.md             # Comprehensive 3,000+ word academic project report
    ├── architecture.md               # System architecture & Mermaid flow diagrams
    ├── dataset_documentation.md      # Complete dataset schema dictionary
    ├── viva_questions.md             # 35 viva questions with beginner-friendly answers
    └── presentation_outline.md       # 12-slide presentation deck outline
```

---

## 🚀 Quick Start & Installation

### Step 1: Clone or Navigate to the Workspace
```powershell
cd "c:\Users\Sridevinivas\Documents\INDUSTRY 4.0 INDIVIDUAL PROJECT"
```

### Step 2: Install Required Dependencies
```powershell
pip install -r requirements.txt
```

### Step 3: Run the Data Collection & Integration Pipeline (Already Populated)
*If you ever wish to re-generate datasets or rebuild the SQLite database from scratch:*
```powershell
python modules/data_collection.py
python modules/data_integration.py
python models/train_models.py
```

### Step 4: Run the Automated Unit Tests
```powershell
pytest -v
```
*(All 12 tests will pass cleanly in ~8 seconds).*

### Quick Start: Single-Click Launch (Windows)
Simply run the included batch launcher from the project root:
```cmd
start_project.bat
```
This automatically launches:
1. **FastAPI Backend** on `http://127.0.0.1:8000` (API Docs: `http://127.0.0.1:8000/docs`)
2. **React + Vite Frontend** on `http://localhost:5173`
3. Opens your default web browser to the platform.

---

### Manual Launch

#### Step 1: Install Python & Node.js Dependencies
```powershell
pip install -r requirements.txt
cd frontend && npm install && cd ..
```

#### Step 2: Run Backend Server
```powershell
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```

#### Step 3: Run React + Vite Frontend (In a separate terminal)
```powershell
cd frontend
npm run dev
```
Navigate to `http://localhost:5173`.

---

## 🧪 Automated Testing

The platform includes a comprehensive test suite covering data engineering, ML inference, and simulation logic:
- `tests/test_data_pipeline.py`: Tests regex material taxonomy standardization (e.g. ensuring "pp" does not match inside "copper"), unit conversions (kg to tons), IQR outlier capping, and SQLite tables.
- `tests/test_models.py`: Tests serialized model loading, metric thresholds ($R^2 > 0.85$), and online pricing inference.
- `tests/test_simulator.py`: Tests baseline ecosystem metrics, production surges (+30%), freight inflation (+20%), plant outage logic, and circular subsidy calculations.

Execute tests via:
```powershell
pytest -v
```

---

## 👨‍🏫 Faculty Demonstration Walkthrough (5-Minute Guide)

When presenting this project to your faculty evaluator or examiner, follow this structured 5-step walkthrough:

### 1. Start on the "Executive Overview" (1 minute)
- Highlight the **150 Monitored Factories** across **9 Industrial Sectors**.
- Point to the **45.4% Circular Diversion Rate** and **$89.5M Net Economic Wealth**.
- Show the **Macroeconomic Circular Balance Sheet** waterfall chart demonstrating how revenue and avoided landfill fees outweigh logistics and secondary processing costs.

### 2. Demonstrate the "Industrial Waste DNA" (1 minute)
- Navigate to **🧬 Industrial Waste DNA**.
- Select **HDPE (Regrind)** and target sector **Automobile Manufacturing**.
- Point out the **DNA Compatibility Score (83.8/100, Grade A)**.
- Adjust the **Foreign Contaminant Burden** slider from 5% to 35%—show the faculty how the score dynamically drops to Grade B or C, and the radar chart contracts. Explain that this represents scientific physical-chemical constraints, NOT computer vision.

### 3. Showcase "Opportunity Discovery" & "Resource Exchange Network" (1 minute)
- Open **🔍 Opportunity Discovery**: show how the AI matchmaker identifies complementary pairs (e.g., Automotive stamping plant supplying steel scrap to a foundry) with Haversine distance and logistics economics.
- Switch to **🌐 Resource Exchange Network**: display the interactive NetworkX graph. Explain that vertices are factories, colored by sector, and directed edges represent circular trades. Highlight the **Anchor Hubs** identified via degree centrality.

### 4. Demonstrate the "What-If Wealth Simulator" (Signature Feature) (1.5 minutes)
- Navigate to **⚡ What-If Simulator**.
- Click the preset button **🏭 Production +30%**: show how the KPIs instantly update (Waste Generated increases by +30%, net wealth climbs, and an automated narrative explanation appears).
- Slide the **Transportation Tariff Factor** to **1.50 (+50%)**: show how freight costs rise and margins compress.
- Select an **Anchor Factory Outage** (e.g., `FACT-001`): show how that plant's closure immediately severs dependent circular loops.
- Emphasize to the examiner that **all outputs are derived dynamically from SQLite mathematical models—there are zero hardcoded static numbers**.

### 5. Prove Machine Learning Rigor & Transparency (30 seconds)
- Navigate to **🤖 ML Model Performance**: show the comparative table where Random Forest ($R^2 = 0.968$) outperforms Gradient Boosting and Linear Regression without data leakage.
- Open **🗃️ Dataset Explorer**: show `dataset_sources.csv` to prove total transparency between real benchmarks (World Bank, CPCB) and synthetic records.
- Open **📖 Project Documentation**: show that the full academic report, architecture diagrams, and 35 viva questions are embedded directly in the application.

---

## 🎓 Academic Documentation & Viva Voce
All academic evaluation materials are located in the `documentation/` folder:
- **`documentation/project_report.md`**: Complete 3,000+ word academic project report.
- **`documentation/architecture.md`**: Detailed technical specifications with Mermaid diagrams.
- **`documentation/dataset_documentation.md`**: Complete schema definitions and measurement units for all 13 datasets.
- **`documentation/viva_questions.md`**: **35 Viva Questions and Answers** covering Industry 4.0, data engineering, machine learning math, digital twins, and project defenses.
- **`documentation/presentation_outline.md`**: 12-slide presentation outline for your viva slide deck.

---

### Author Note
Developed as an autonomous, production-grade individual Industry 4.0 capstone project. Engineered for local execution, maximum explainability, and rigorous academic excellence.

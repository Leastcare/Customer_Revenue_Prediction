# Customer Revenue Prediction

A machine learning web application that predicts estimated customer revenue based on purchasing behaviour, built with scikit-learn and deployed using Streamlit.

---

## Project Overview

This project was developed as part of an **MCA Summer Training** programme. It trains and compares four regression models on the [Online Retail II dataset](https://archive.ics.uci.edu/dataset/502/online+retail+ii) (UCI), selects the best-performing model, and deploys it as an interactive web application.

**Developer:** Agnibha Paul

---

## Machine Learning Pipeline

### Dataset
- **Source:** Online Retail II (UCI Machine Learning Repository)
- **Raw size:** ~1,067,371 transactions × 8 columns
- **After cleaning:** 779,425 rows (returns and credits excluded)
- **After feature engineering:** 5,878 customers × 5 features + 1 target

### Data Cleaning Steps
1. Remove duplicate rows (34,335 removed)
2. Drop rows with missing `Customer ID` (~235,151 rows)
3. Cast `Customer ID` to integer
4. Parse `InvoiceDate` as datetime
5. Filter out returns and credits (`Quantity > 0` and `Price > 0`)
6. Create `Revenue = Quantity × Price`

### Feature Engineering
Transaction-level data is aggregated to one row per customer:

| Feature | Description |
|---|---|
| `Total_Quantity` | Sum of all units purchased |
| `Average_Price` | Mean price per unit |
| `Number_of_Transactions` | Count of distinct invoices |
| `Number_of_Products` | Count of distinct products purchased |
| `Average_Quantity` | Mean units per transaction |

### Model Comparison

| Model | MAE (£) | RMSE (£) | R² Score | Selected |
|---|---|---|---|---|
| **Linear Regression** | 959.99 | 4,438.96 | **0.9457** | Yes |
| Random Forest | 656.37 | 7,549.95 | 0.8430 | No |
| K-Nearest Neighbours | 932.13 | 8,464.57 | 0.8027 | No |
| Decision Tree | 999.67 | 10,806.46 | 0.6784 | No |

**Selected model:** Linear Regression (highest R² score of `0.9457` and lowest RMSE of `£4,438.96`). Random Forest achieved a lower MAE (`£656.37`).

---

## UI/UX & Feature Enhancements

- **Cinematic 3D Splash Screen (Revenue Intelligence Factory):** Interactive full-viewport WebGL experience built with **Three.js** via Streamlit `components.v2` (no extra Python dependencies or page reload required).
  - **6-Stage Construction Sequence:** Foundation & gantry hall → Customer Data Intake (`Online Retail II`) → 5 visually distinct feature stations (`TOTAL QUANTITY`, `AVERAGE PRICE`, `NUMBER OF TRANSACTIONS`, `NUMBER OF PRODUCTS`, `AVERAGE QUANTITY`) → transparent animated data pipelines → central **Linear Regression** prediction engine (tilted 3D hyperplane & scatter points inside gimbal rings, not a neural network) → **Revenue Output Terminal** with self-drawing illustrative waveform.
  - **Continuous Living Scene & Camera Walkthrough:** Smooth `CatmullRomCurve3` ground-level walkthrough transitioning to a hero pullback with subtle mouse parallax, plus continuous motion across conveyors, robotic arms, gauges, carousels, and flowing data particles.
  - **Controls & Themes:** Supports both Dark Mode (original purple gradient) and Light Mode (Slate & Teal) via a subtle top-right toggle, plus a discreet **Skip Intro** control. Title reveal (`CUSTOMER REVENUE PREDICTION`) and **Enter the Factory** button (Lucide `ArrowRight`) transition smoothly into the dashboard.
  - **Visit Behaviour:** Plays on every fresh visit or browser refresh (no permanent browser storage bypass); stays inside the dashboard for subsequent Streamlit reruns.
  - **Adaptive Performance & Fallbacks:** Scales pixel ratio, segments, and particle counts for desktop/tablet/mobile. Gracefully falls back to a lightweight animated isometric SVG factory if WebGL is unavailable, `prefers-reduced-motion` is enabled, or the Three.js CDN is unreachable.
- **Consistent Lucide Icons:** All emojis in the application UI have been replaced with inline SVG Lucide icons (and SVG CSS masks for native Streamlit widgets) with consistent size and stroke weight.
- **Dark & Light Theme Toggle:** Switch directly from the sidebar while preserving all entered input values, the latest prediction, and session history.
  - **Dark Mode (default):** Preserves the original purple gradient (`#0f0c29` → `#302b63` → `#24243e`) and visual identity.
  - **Light Mode:** Clean Slate & Teal financial analytics palette (`#F3F7F7` background, `#FFFFFF` cards, `#1E3438` text, `#0F766E` accent, `#DCE7E5` borders).
- **Enhanced KPI Cards:** Equal-width cards for R² Score (with subtle progress indicator), Mean Absolute Error (MAE), and Root Mean Squared Error (RMSE) in the Model Performance tab.
- **Interactive Model Comparison Charts:** Responsive Plotly horizontal bar charts comparing all four models on R² Score, MAE, and RMSE with the deployed model highlighted.
- **Linear Regression Coefficient Analysis:** Diverging horizontal bar chart and companion table extracted dynamically from the trained model (`linear_regression_model.pkl`) alongside an interpretation note.
- **Illustrative Sample Customer Profiles:** Selector for *Low-volume Customer*, *Regular Customer*, and *High-volume Customer* profiles to populate the five editable fields without automatically running a prediction.
- **Session Prediction History:** Records timestamped predictions with all five inputs (most recent first) and includes a *Clear History* button. Stored only in Streamlit session state for the active browser session.
- **Downloadable CSV Report:** Exports the latest valid prediction, inputs, timestamp, model name, and evaluation metrics using `st.download_button`.

---

## Getting Started

### Prerequisites
- Python 3.9+
- pip

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd Customer_Revenue_Prediction

# Install dependencies
pip install -r requirements.txt
```

### Running the App

```bash
streamlit run app.py
```

The app will open in your browser at `http://localhost:8501`.

---

## Project Structure

```text
Customer_Revenue_Prediction/
│
├── app.py                              # Main Streamlit web application
├── splash.py                           # Streamlit components.v2 3D splash bridge
├── styles.py                           # Dark & Light theme CSS + widget icon bindings
├── charts.py                           # Plotly model comparison & coefficient charts
├── ui_icons.py                         # Centralized Lucide SVG icon helper
├── assets/
│   ├── favicon.svg                     # Lucide wallet SVG favicon
│   ├── splash_styles.css               # Theme-aware splash overlay styles
│   └── splash.js                       # Procedural Three.js 3D factory & SVG fallback
├── Customer_Revenue_Prediction.ipynb   # Full ML pipeline notebook
├── details.md                          # Interview preparation & project notes
├── linear_regression_model.pkl         # Serialised trained model
├── feature_columns.pkl                 # Feature column order
├── model_metadata.json                 # Model metrics and metadata
├── online_retail_II.csv                # Raw dataset
├── requirements.txt                    # Python dependencies
└── README.md                           # This file
```

---

## Application Tabs

### Predict Revenue
- Illustrative sample customer profile selector (*Low-volume*, *Regular*, *High-volume*)
- Input fields for all 5 customer behaviour features with tooltips
- Real-time input validation warnings and negative prediction guard
- Prediction result card with derived metrics (revenue per transaction, revenue per unit)
- Downloadable CSV prediction report
- Session-scoped prediction history table with *Clear History* button

### Model Performance
- Three equal-width KPI cards (R² Score, Mean Absolute Error, Root Mean Squared Error)
- Model comparison table and interactive Plotly charts (R², MAE, RMSE)
- Linear Regression diverging coefficient chart and summary table
- Feature descriptions and known model limitations

---

## Known Limitations

- No demographic or geographic features (country, customer segment)
- No seasonality or time-series components
- Model may need retraining as purchasing behaviour evolves over time
- Outlier customers (very high revenue) may influence predictions disproportionately
- No feature scaling for distance-based models (e.g., KNN)
- Prediction history is session-scoped and does not persist across page refreshes or separate browser sessions

---

## Dependencies

| Package | Version |
|---|---|
| streamlit | 1.60.0 |
| pandas | 3.0.5 |
| numpy | 2.4.6 |
| scikit-learn | 1.9.0 |
| matplotlib | 3.11.1 |
| seaborn | >=0.12.0 |
| joblib | 1.5.3 |
| plotly | >=5.24.0 |

---

## License

This project is for educational purposes as part of an MCA Summer Training programme.

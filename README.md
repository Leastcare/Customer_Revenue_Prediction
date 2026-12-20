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

- **3-Second Isometric Factory Intro:** Compact, layered metallic industrial facility built with inline SVG and CSS mechanical animations via Streamlit `components.v2` (no 3D libraries, no external CDN, no loading delay).
  - **0–1s:** Beveled foundation platforms, gantry beams, and moving incoming conveyor assemble.
  - **1–2s:** Five distinct processing stations (`Total Quantity`, `Average Price`, `Transactions`, `Products`, `Avg Quantity`) appear and link via thin illuminated pipelines.
  - **2–3s:** Central **Linear Regression** processing unit activates with a traveling light pulse, revealing the completed facility and `CUSTOMER REVENUE PREDICTION` title before transitioning automatically into the dashboard.
  - **Skip Intro & Session Behaviour:** Includes a small top-right **Skip Intro** button for instant entry with a single-fire guard. Plays on every fresh visit or browser refresh (`st.session_state`); subsequent dashboard reruns never replay it.
  - **Theme Compatible:** Preserves the exact original dark purple gradient (`#0f0c29` → `#302b63` → `#24243e`) and adapts cleanly to the Slate & Teal light theme.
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
├── splash.py                           # Streamlit components.v2 minimal splash bridge
├── styles.py                           # Dark & Light theme CSS + widget icon bindings
├── charts.py                           # Plotly model comparison & coefficient charts
├── ui_icons.py                         # Centralized Lucide SVG icon helper
├── assets/
│   ├── favicon.svg                     # Lucide wallet SVG favicon
│   ├── splash_styles.css               # 3-second isometric factory CSS (dark & light)
│   └── splash.js                       # Layered SVG factory & single-fire 3s controller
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

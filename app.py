"""Customer Revenue Prediction — Streamlit Web Application.

Enhances the original MCA Summer Training project with Lucide icons,
Dark (original purple gradient) / Light (Slate & Teal) theme switching,
KPI metric cards, Plotly model comparison charts, Linear Regression
coefficient analysis, prediction history, CSV report export, and
illustrative sample customer profiles.
"""

from datetime import datetime
import json
from pathlib import Path
import pickle

import pandas as pd
import streamlit as st

from charts import build_coefficient_chart, build_model_comparison_bar
from splash import render_splash_if_needed
from styles import build_stylesheet
from ui_icons import icon_heading, lucide_svg

# ---------------------------------------------------
# Constants & Defaults
# ---------------------------------------------------
BASE_DIR = Path(__file__).resolve().parent
FAVICON_PATH = BASE_DIR / "assets" / "favicon.svg"

DEFAULT_INPUTS = {
    "inp_total_quantity": 100,
    "inp_average_price": 5.00,
    "inp_number_of_transactions": 10,
    "inp_number_of_products": 20,
    "inp_average_quantity": 10.00,
}

# Illustrative sample profiles grounded in the Online Retail II customer quartiles
# (not actual customer records).
SAMPLE_PROFILES = {
    "Low-volume Customer": {
        "inp_total_quantity": 180,
        "inp_average_price": 2.50,
        "inp_number_of_transactions": 2,
        "inp_number_of_products": 18,
        "inp_average_quantity": 6.00,
    },
    "Regular Customer": {
        "inp_total_quantity": 480,
        "inp_average_price": 3.00,
        "inp_number_of_transactions": 4,
        "inp_number_of_products": 45,
        "inp_average_quantity": 9.60,
    },
    "High-volume Customer": {
        "inp_total_quantity": 3200,
        "inp_average_price": 5.20,
        "inp_number_of_transactions": 14,
        "inp_number_of_products": 180,
        "inp_average_quantity": 25.00,
    },
}

MODEL_COMPARISON_DATA = {
    "Model": [
        "Linear Regression",
        "Random Forest",
        "K-Nearest Neighbours",
        "Decision Tree",
    ],
    "MAE (£)": [959.99, 656.37, 932.13, 999.67],
    "RMSE (£)": [4438.96, 7549.95, 8464.57, 10806.46],
    "R² Score": [0.9457, 0.8430, 0.8027, 0.6784],
    "Selected": ["Yes", "No", "No", "No"],
}


# ---------------------------------------------------
# Page Configuration
# ---------------------------------------------------
st.set_page_config(
    page_title="Customer Revenue Prediction",
    page_icon=str(FAVICON_PATH) if FAVICON_PATH.exists() else None,
    layout="wide",
)


# ---------------------------------------------------
# Session State Initialization
# ---------------------------------------------------
def init_session_state() -> None:
    """Initialize theme, input values, last prediction, and session history."""
    if "theme_toggle" not in st.session_state:
        st.session_state["theme_toggle"] = False  # False = original Dark Mode
    for key, value in DEFAULT_INPUTS.items():
        if key not in st.session_state:
            st.session_state[key] = value
    if "prediction_history" not in st.session_state:
        st.session_state["prediction_history"] = []
    if "last_prediction" not in st.session_state:
        st.session_state["last_prediction"] = None
    if "last_error" not in st.session_state:
        st.session_state["last_error"] = None
    if "applied_profile" not in st.session_state:
        st.session_state["applied_profile"] = None


def apply_sample_profile() -> None:
    """Populate the five input fields from the chosen illustrative profile."""
    choice = st.session_state.get("sample_profile_select", "Select a profile...")
    profile = SAMPLE_PROFILES.get(choice)
    if profile:
        for key, value in profile.items():
            st.session_state[key] = value
        st.session_state["applied_profile"] = choice
    else:
        st.session_state["applied_profile"] = None


def clear_prediction_history() -> None:
    """Clear prediction history stored in the active browser session."""
    st.session_state["prediction_history"] = []


def build_report_csv(record: dict, meta: dict) -> bytes:
    """Serialize a prediction record and model metadata to a UTF-8 CSV."""
    report_df = pd.DataFrame(
        [
            {
                "Prediction Timestamp": record["timestamp"],
                "Total Quantity": record["total_quantity"],
                "Average Price (£)": record["average_price"],
                "Number of Transactions": record["number_of_transactions"],
                "Number of Products": record["number_of_products"],
                "Average Quantity": record["average_quantity"],
                "Predicted Customer Revenue (£)": round(record["prediction"], 2),
                "Model Name": meta["algorithm"],
                "R2 Score": meta["r2_score"],
                "MAE (£)": meta["mae"],
                "RMSE (£)": meta["rmse"],
            }
        ]
    )
    return report_df.to_csv(index=False).encode("utf-8-sig")


init_session_state()


# ---------------------------------------------------
# Load Model & Metadata
# ---------------------------------------------------
@st.cache_resource
def load_model():
    with open("linear_regression_model.pkl", "rb") as f:
        loaded_model = pickle.load(f)
    with open("feature_columns.pkl", "rb") as f:
        loaded_features = pickle.load(f)
    return loaded_model, loaded_features


@st.cache_data
def load_metadata():
    with open("model_metadata.json", "r", encoding="utf-8") as f:
        return json.load(f)


try:
    model, feature_columns = load_model()
    meta = load_metadata()
except FileNotFoundError as e:
    st.error(f"Required file not found: {e}")
    st.stop()


# ---------------------------------------------------
# Cinematic 3D Splash Screen (fresh visits / refresh)
# ---------------------------------------------------
if render_splash_if_needed(meta):
    st.stop()


active_theme = "light" if st.session_state["theme_toggle"] else "dark"
st.markdown(build_stylesheet(active_theme), unsafe_allow_html=True)


# ---------------------------------------------------
# Sidebar
# ---------------------------------------------------
with st.sidebar:
    st.markdown(
        icon_heading(
            "wallet",
            "Revenue Predictor",
            tag="h2",
            size=22,
            class_name="icon-heading icon-heading--sidebar-brand",
        ),
        unsafe_allow_html=True,
    )
    st.toggle(
        "Light Mode",
        key="theme_toggle",
        help="Switch between the original Dark Mode and the Slate & Teal Light Mode.",
    )
    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)

    st.markdown(
        icon_heading(
            "brain-circuit",
            "Model",
            tag="h3",
            size=17,
            class_name="icon-heading icon-heading--sidebar-section",
        ),
        unsafe_allow_html=True,
    )
    st.markdown(f"**Algorithm:** {meta['algorithm']}")
    st.markdown(f"**R² Score:** `{meta['r2_score']}`")
    st.markdown(f"**MAE:** `£{meta['mae']:,.2f}`")
    st.markdown(f"**RMSE:** `£{meta['rmse']:,.2f}`")

    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)

    st.markdown(
        icon_heading(
            "database",
            "Dataset",
            tag="h3",
            size=17,
            class_name="icon-heading icon-heading--sidebar-section",
        ),
        unsafe_allow_html=True,
    )
    st.markdown(f"**Source:** {meta['dataset']}")
    st.markdown(f"**Customers:** `{meta['n_customers']:,}`")
    st.markdown(f"**Features:** `{meta['n_features']}`")

    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)

    st.markdown(
        icon_heading(
            "user-round",
            "About",
            tag="h3",
            size=17,
            class_name="icon-heading icon-heading--sidebar-section",
        ),
        unsafe_allow_html=True,
    )
    st.markdown(f"**Developer:** {meta['author']}")
    st.markdown(f"**Project:** {meta['project']}")

    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)
    st.caption("Built with Streamlit · scikit-learn")


# ---------------------------------------------------
# Main Title
# ---------------------------------------------------
st.markdown(
    icon_heading(
        "wallet",
        "Customer Revenue Prediction",
        tag="h1",
        size=34,
        class_name="icon-heading icon-heading--page",
    ),
    unsafe_allow_html=True,
)
st.markdown(
    "Predict estimated customer revenue using a trained **Linear Regression** model "
    "built on the Online Retail II dataset."
)
st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)


# ---------------------------------------------------
# Tabs
# ---------------------------------------------------
tab1, tab2 = st.tabs(["Predict Revenue", "Model Performance"])

# ==================================================
# TAB 1 — Prediction
# ==================================================
with tab1:

    st.markdown(
        icon_heading(
            "calculator",
            "Customer Behaviour Inputs",
            tag="h3",
            size=20,
            class_name="icon-heading icon-heading--section",
        ),
        unsafe_allow_html=True,
    )
    st.markdown(
        "Enter the customer's purchasing behaviour below. "
        "All fields are required."
    )

    # Illustrative Sample Profiles Selector
    with st.container(border=True, key="profile_box"):
        prof_col1, prof_col2 = st.columns([2, 3])
        with prof_col1:
            st.selectbox(
                "Load Sample Customer Profile",
                options=["Select a profile..."] + list(SAMPLE_PROFILES.keys()),
                key="sample_profile_select",
                on_change=apply_sample_profile,
                help="Populates the five input fields with illustrative values without running a prediction.",
            )
        with prof_col2:
            st.markdown(
                f'<p class="note-inline" style="margin-top: 2.05rem;">'
                f'{lucide_svg("info", size=14)}'
                f"<span>Illustrative sample profiles only (not actual customer records). "
                f"All fields remain editable.</span></p>",
                unsafe_allow_html=True,
            )

    col1, col2, col3 = st.columns(3)

    with col1:
        total_quantity = st.number_input(
            "Total Quantity Purchased",
            min_value=1,
            max_value=500_000,
            step=1,
            key="inp_total_quantity",
            help="Total units purchased by this customer across all orders.",
        )

    with col2:
        average_price = st.number_input(
            "Average Unit Price (£)",
            min_value=0.01,
            max_value=10_000.0,
            step=0.01,
            format="%.2f",
            key="inp_average_price",
            help="Average price per unit across all products purchased.",
        )

    with col3:
        number_of_transactions = st.number_input(
            "Number of Transactions",
            min_value=1,
            max_value=10_000,
            step=1,
            key="inp_number_of_transactions",
            help="Total number of distinct invoices/orders placed.",
        )

    col4, col5 = st.columns(2)

    with col4:
        number_of_products = st.number_input(
            "Unique Products Purchased",
            min_value=1,
            max_value=5_000,
            step=1,
            key="inp_number_of_products",
            help="Number of distinct product types the customer has purchased.",
        )

    with col5:
        average_quantity = st.number_input(
            "Average Quantity per Order",
            min_value=0.01,
            max_value=50_000.0,
            step=0.01,
            format="%.2f",
            key="inp_average_quantity",
            help="Average number of units purchased per transaction.",
        )

    st.markdown("")

    # ---------------------------------------------------
    # Input Validation
    # ---------------------------------------------------
    validation_warnings = []

    if average_quantity > total_quantity:
        validation_warnings.append(
            "Average quantity per order cannot exceed total quantity purchased."
        )

    if number_of_transactions > total_quantity:
        validation_warnings.append(
            "Number of transactions cannot exceed total quantity purchased."
        )

    if number_of_products > number_of_transactions * 50:
        validation_warnings.append(
            "Unique product count seems unusually high relative to transaction count."
        )

    for warning_text in validation_warnings:
        st.markdown(
            f'<div class="callout-card callout-card--warning">'
            f'{lucide_svg("triangle-alert", size=18)}'
            f"<span>{warning_text}</span></div>",
            unsafe_allow_html=True,
        )

    if validation_warnings:
        st.markdown("")

    # ---------------------------------------------------
    # Predict Button
    # ---------------------------------------------------
    predict_clicked = st.button(
        "Predict Revenue",
        key="btn_predict",
        width="stretch",
        disabled=bool(validation_warnings),
    )

    if validation_warnings:
        st.caption("Fix the warnings above to enable prediction.")

    if predict_clicked:
        input_data = pd.DataFrame(
            [
                [
                    total_quantity,
                    average_price,
                    number_of_transactions,
                    number_of_products,
                    average_quantity,
                ]
            ],
            columns=feature_columns,
        )

        try:
            prediction = float(model.predict(input_data)[0])
            timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

            if prediction < 0:
                st.session_state["last_prediction"] = None
                st.session_state["last_error"] = (
                    f"The model returned a negative revenue estimate (£{prediction:,.2f}). "
                    "This input combination is outside the model's reliable range. "
                    "Try adjusting the values to better reflect realistic purchasing behaviour."
                )
            else:
                record = {
                    "timestamp": timestamp,
                    "total_quantity": int(total_quantity),
                    "average_price": float(average_price),
                    "number_of_transactions": int(number_of_transactions),
                    "number_of_products": int(number_of_products),
                    "average_quantity": float(average_quantity),
                    "prediction": prediction,
                }
                st.session_state["last_error"] = None
                st.session_state["last_prediction"] = record
                st.session_state["prediction_history"].insert(0, record)

        except Exception as e:
            st.session_state["last_prediction"] = None
            st.session_state["last_error"] = f"Prediction failed: {e}"

    # Render active error or persisted latest prediction (survives theme switches & downloads)
    if st.session_state["last_error"]:
        st.markdown(
            f'<div class="callout-card callout-card--error">'
            f'{lucide_svg("circle-alert", size=18)}'
            f'<span>{st.session_state["last_error"]}</span></div>',
            unsafe_allow_html=True,
        )

    last_pred = st.session_state["last_prediction"]
    if last_pred:
        inputs_changed = (
            int(total_quantity) != last_pred["total_quantity"]
            or round(float(average_price), 2) != round(last_pred["average_price"], 2)
            or int(number_of_transactions) != last_pred["number_of_transactions"]
            or int(number_of_products) != last_pred["number_of_products"]
            or round(float(average_quantity), 2) != round(last_pred["average_quantity"], 2)
        )

        st.markdown(
            f"""
            <div class="result-card">
                <p class="result-eyebrow">
                    {lucide_svg("trending-up", size=18)}
                    <span>Estimated Customer Revenue</span>
                </p>
                <p class="result-amount">£{last_pred['prediction']:,.2f}</p>
                <p class="result-label">
                    Based on {last_pred['number_of_transactions']} transaction(s) ·
                    {last_pred['number_of_products']} product(s) ·
                    {last_pred['total_quantity']:,} units purchased
                </p>
            </div>
            """,
            unsafe_allow_html=True,
        )

        if inputs_changed:
            st.markdown(
                f'<p class="note-inline">{lucide_svg("info", size=14)}'
                f"<span>Input values have changed since this prediction was generated "
                f"({last_pred['timestamp']}). Click Predict Revenue to update.</span></p>",
                unsafe_allow_html=True,
            )

        st.markdown("")
        rc1, rc2, rc3 = st.columns(3)
        with rc1:
            st.metric("Predicted Revenue", f"£{last_pred['prediction']:,.2f}")
        with rc2:
            st.metric(
                "Revenue per Transaction",
                f"£{last_pred['prediction'] / last_pred['number_of_transactions']:,.2f}",
            )
        with rc3:
            st.metric(
                "Revenue per Unit",
                f"£{last_pred['prediction'] / last_pred['total_quantity']:,.4f}",
            )

        st.markdown("")
        st.markdown(
            f'<div class="callout-card callout-card--info">'
            f'{lucide_svg("info", size=18)}'
            f"<span>This prediction is based on the customer's purchasing behaviour features. "
            f"It estimates the total revenue this customer profile would generate. "
            f"The model has an R² of {meta['r2_score']} and a mean absolute error of "
            f"£{meta['mae']:,.2f}.</span></div>",
            unsafe_allow_html=True,
        )

        st.markdown("")
        csv_bytes = build_report_csv(last_pred, meta)
        safe_ts = last_pred["timestamp"].replace(":", "").replace(" ", "_").replace("-", "")
        st.download_button(
            label="Download Report (CSV)",
            data=csv_bytes,
            file_name=f"customer_revenue_prediction_{safe_ts}.csv",
            mime="text/csv",
            key="btn_download_report",
        )

    # ---------------------------------------------------
    # Prediction History (Session-scoped)
    # ---------------------------------------------------
    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)
    hist_head_col, hist_btn_col = st.columns([4, 1])
    with hist_head_col:
        st.markdown(
            icon_heading(
                "history",
                "Prediction History",
                tag="h3",
                size=20,
                class_name="icon-heading icon-heading--section",
            ),
            unsafe_allow_html=True,
        )
    with hist_btn_col:
        if st.session_state["prediction_history"]:
            st.button(
                "Clear History",
                key="btn_clear_history",
                on_click=clear_prediction_history,
                width="stretch",
            )

    history = st.session_state["prediction_history"]
    if history:
        history_df = pd.DataFrame(
            [
                {
                    "Timestamp": item["timestamp"],
                    "Total Quantity": item["total_quantity"],
                    "Average Price (£)": item["average_price"],
                    "Transactions": item["number_of_transactions"],
                    "Unique Products": item["number_of_products"],
                    "Average Quantity": item["average_quantity"],
                    "Predicted Revenue (£)": item["prediction"],
                }
                for item in history
            ]
        )
        st.dataframe(
            history_df,
            width="stretch",
            hide_index=True,
            column_config={
                "Total Quantity": st.column_config.NumberColumn(format="%d"),
                "Average Price (£)": st.column_config.NumberColumn(format="£%.2f"),
                "Transactions": st.column_config.NumberColumn(format="%d"),
                "Unique Products": st.column_config.NumberColumn(format="%d"),
                "Average Quantity": st.column_config.NumberColumn(format="%.2f"),
                "Predicted Revenue (£)": st.column_config.NumberColumn(format="£%.2f"),
            },
        )
    else:
        st.markdown(
            f'<p class="note-inline">{lucide_svg("info", size=14)}'
            f"<span>No predictions recorded in this session yet. Submit a prediction above "
            f"to build your session history.</span></p>",
            unsafe_allow_html=True,
        )

    st.caption(
        "Prediction history is stored only for the current browser session and does not "
        "persist across page refreshes or separate sessions."
    )


# ==================================================
# TAB 2 — Model Performance
# ==================================================
with tab2:

    st.markdown(
        icon_heading(
            "chart-no-axes-combined",
            "Model Evaluation Summary",
            tag="h3",
            size=20,
            class_name="icon-heading icon-heading--section",
        ),
        unsafe_allow_html=True,
    )
    st.markdown(
        "Four regression models were trained and compared. "
        "The best model by R² score was selected for deployment."
    )

    r2_pct = max(0.0, min(100.0, float(meta["r2_score"]) * 100.0))
    st.markdown(
        f"""
        <div class="kpi-grid">
            <div class="kpi-card">
                <div>
                    <div class="kpi-card__top">
                        <p class="kpi-card__label">R² Score</p>
                        <span class="kpi-card__icon">{lucide_svg("target", size=18)}</span>
                    </div>
                    <p class="kpi-card__value">{meta['r2_score']:.4f}</p>
                    <p class="kpi-card__desc">Proportion of variance explained by the model.</p>
                </div>
                <div class="kpi-progress" aria-label="R squared {r2_pct:.2f} percent">
                    <div class="kpi-progress__track">
                        <div class="kpi-progress__fill" style="width: {r2_pct:.2f}%;"></div>
                    </div>
                </div>
            </div>
            <div class="kpi-card">
                <div>
                    <div class="kpi-card__top">
                        <p class="kpi-card__label">Mean Absolute Error</p>
                        <span class="kpi-card__icon">{lucide_svg("ruler", size=18)}</span>
                    </div>
                    <p class="kpi-card__value">£{meta['mae']:,.2f}</p>
                    <p class="kpi-card__desc">Average absolute difference between predicted and actual revenue.</p>
                </div>
            </div>
            <div class="kpi-card">
                <div>
                    <div class="kpi-card__top">
                        <p class="kpi-card__label">Root Mean Squared Error</p>
                        <span class="kpi-card__icon">{lucide_svg("chart-column", size=18)}</span>
                    </div>
                    <p class="kpi-card__value">£{meta['rmse']:,.2f}</p>
                    <p class="kpi-card__desc">Penalizes larger prediction errors more heavily.</p>
                </div>
            </div>
        </div>
        """,
        unsafe_allow_html=True,
    )

    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)

    # ---------------------------------------------------
    # Model Comparison Table & Charts
    # ---------------------------------------------------
    st.markdown(
        icon_heading(
            "chart-bar",
            "Model Comparison",
            tag="h3",
            size=20,
            class_name="icon-heading icon-heading--section",
        ),
        unsafe_allow_html=True,
    )

    df_compare = pd.DataFrame(MODEL_COMPARISON_DATA)
    selected_model_name = meta["algorithm"]

    st.dataframe(
        df_compare,
        width="stretch",
        hide_index=True,
        column_config={
            "MAE (£)": st.column_config.NumberColumn(format="£%.2f"),
            "RMSE (£)": st.column_config.NumberColumn(format="£%.2f"),
            "R² Score": st.column_config.ProgressColumn(
                min_value=0,
                max_value=1,
                format="%.4f",
            ),
        },
    )

    st.markdown("")
    r2_fig = build_model_comparison_bar(
        df_compare=df_compare,
        metric_col="R² Score",
        title="R² Score by Model (Higher is Better)",
        xaxis_title="R² Score",
        value_format="r2",
        higher_is_better=True,
        selected_model=selected_model_name,
        theme=active_theme,
    )
    st.plotly_chart(r2_fig, width="stretch", theme=None, config={"displayModeBar": False})

    chart_col1, chart_col2 = st.columns(2)
    with chart_col1:
        mae_fig = build_model_comparison_bar(
            df_compare=df_compare,
            metric_col="MAE (£)",
            title="MAE by Model (Lower is Better)",
            xaxis_title="Mean Absolute Error (£)",
            value_format="currency",
            higher_is_better=False,
            selected_model=selected_model_name,
            theme=active_theme,
        )
        st.plotly_chart(mae_fig, width="stretch", theme=None, config={"displayModeBar": False})

    with chart_col2:
        rmse_fig = build_model_comparison_bar(
            df_compare=df_compare,
            metric_col="RMSE (£)",
            title="RMSE by Model (Lower is Better)",
            xaxis_title="Root Mean Squared Error (£)",
            value_format="currency",
            higher_is_better=False,
            selected_model=selected_model_name,
            theme=active_theme,
        )
        st.plotly_chart(rmse_fig, width="stretch", theme=None, config={"displayModeBar": False})

    st.caption(
        f"The deployed model ({selected_model_name}) is highlighted. It achieves the highest "
        "R² score (0.9457) and lowest RMSE (£4,438.96); Random Forest achieved a lower MAE (£656.37)."
    )

    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)

    # ---------------------------------------------------
    # Linear Regression Coefficient Analysis
    # ---------------------------------------------------
    st.markdown(
        icon_heading(
            "sliders-horizontal",
            "Linear Regression Coefficient Analysis",
            tag="h3",
            size=20,
            class_name="icon-heading icon-heading--section",
        ),
        unsafe_allow_html=True,
    )
    st.markdown(
        "The chart below displays the actual learned coefficients extracted directly from "
        f"the deployed **{selected_model_name}** model (`intercept: £{float(model.intercept_):,.2f}`)."
    )

    coef_df = pd.DataFrame(
        {
            "Feature": feature_columns,
            "Coefficient": [float(c) for c in model.coef_],
        }
    )
    coef_df["Direction"] = coef_df["Coefficient"].apply(
        lambda val: "Positive" if val >= 0 else "Negative"
    )

    coef_fig = build_coefficient_chart(coef_df, theme=active_theme)
    st.plotly_chart(coef_fig, width="stretch", theme=None, config={"displayModeBar": False})

    st.dataframe(
        coef_df.sort_values(by="Coefficient", ascending=False),
        width="stretch",
        hide_index=True,
        column_config={
            "Coefficient": st.column_config.NumberColumn(format="%+.4f"),
        },
    )

    st.markdown(
        f'<div class="callout-card callout-card--info">'
        f'{lucide_svg("info", size=18)}'
        f"<span><strong>How to interpret coefficients:</strong> Each coefficient represents "
        f"the model's learned change in predicted revenue (£) for a one-unit increase in that "
        f"feature, <em>holding all other features constant</em>. "
        f"A <strong>positive</strong> coefficient pushes predicted revenue upward, while a "
        f"<strong>negative</strong> coefficient pushes it downward. Because purchasing "
        f"features can be correlated (for example, transactions, quantities, and unique products), "
        f"coefficients reflect statistical relationships learned by the model rather than "
        f"isolated causal effects.</span></div>",
        unsafe_allow_html=True,
    )

    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)

    # ---------------------------------------------------
    # Feature Description
    # ---------------------------------------------------
    st.markdown(
        icon_heading(
            "table-2",
            "Feature Description",
            tag="h3",
            size=20,
            class_name="icon-heading icon-heading--section",
        ),
        unsafe_allow_html=True,
    )
    feature_data = {
        "Feature": feature_columns,
        "Description": [
            "Sum of all units purchased by the customer",
            "Mean price per unit across all products",
            "Count of distinct invoices placed",
            "Count of distinct product types purchased",
            "Mean units per transaction",
        ],
    }
    st.dataframe(pd.DataFrame(feature_data), width="stretch", hide_index=True)

    st.markdown('<div class="custom-divider"></div>', unsafe_allow_html=True)

    # ---------------------------------------------------
    # Known Limitations
    # ---------------------------------------------------
    st.markdown(
        icon_heading(
            "circle-alert",
            "Known Limitations",
            tag="h3",
            size=20,
            class_name="icon-heading icon-heading--section",
        ),
        unsafe_allow_html=True,
    )
    st.markdown(
        """
    - **No demographic data** — country, customer age, or segment are not considered.
    - **No seasonality** — temporal patterns (holidays, peak seasons) are not captured.
    - **Outlier sensitivity** — a small number of very high-revenue customers may skew predictions.
    - **Retraining required** — model performance may degrade over time as purchasing behaviour evolves.
    - **No feature scaling** — KNN and other distance-based models may underperform due to raw feature magnitudes.
    """
    )

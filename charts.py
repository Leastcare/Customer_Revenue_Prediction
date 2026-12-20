"""Plotly chart builders for model comparison and coefficient analysis.

All charts automatically adapt to the active theme (dark purple vs. light Slate & Teal).
"""

import pandas as pd
import plotly.graph_objects as go


def _chart_palette(theme: str) -> dict[str, str]:
    """Return theme-aligned chart colours."""
    if theme == "light":
        return {
            "text": "#1E3438",
            "muted": "#647477",
            "grid": "#DCE7E5",
            "zero": "#647477",
            "selected": "#0F766E",
            "other": "#A7BFBC",
            "pos": "#0F766E",
            "neg": "#C2410C",
            "paper": "rgba(0,0,0,0)",
            "plot": "rgba(0,0,0,0)",
            "hover_bg": "#FFFFFF",
            "hover_border": "#DCE7E5",
        }

    return {
        "text": "#f8fafc",
        "muted": "rgba(255,255,255,0.68)",
        "grid": "rgba(255,255,255,0.10)",
        "zero": "rgba(255,255,255,0.45)",
        "selected": "#7c3aed",
        "other": "rgba(167, 139, 250, 0.36)",
        "pos": "#a78bfa",
        "neg": "#f87171",
        "paper": "rgba(0,0,0,0)",
        "plot": "rgba(0,0,0,0)",
        "hover_bg": "#1e1a3c",
        "hover_border": "rgba(167, 139, 250, 0.4)",
    }


def _apply_common_layout(
    fig: go.Figure,
    palette: dict[str, str],
    title: str,
    xaxis_title: str,
    height: int = 290,
) -> go.Figure:
    """Apply consistent responsive styling across all Plotly charts."""
    fig.update_layout(
        title=dict(
            text=title,
            font=dict(size=15, color=palette["text"], family="sans-serif"),
            x=0,
            xanchor="left",
            pad=dict(b=6),
        ),
        height=height,
        margin=dict(l=12, r=64, t=44, b=42),
        paper_bgcolor=palette["paper"],
        plot_bgcolor=palette["plot"],
        font=dict(color=palette["text"], size=12, family="sans-serif"),
        showlegend=False,
        xaxis=dict(
            title=dict(text=xaxis_title, font=dict(size=12, color=palette["muted"])),
            gridcolor=palette["grid"],
            tickfont=dict(color=palette["muted"], size=11),
            zeroline=True,
            zerolinecolor=palette["zero"],
            zerolinewidth=1,
            fixedrange=True,
        ),
        yaxis=dict(
            tickfont=dict(color=palette["text"], size=12),
            automargin=True,
            fixedrange=True,
        ),
        hoverlabel=dict(
            bgcolor=palette["hover_bg"],
            bordercolor=palette["hover_border"],
            font=dict(color=palette["text"], size=12),
        ),
        bargap=0.34,
    )
    return fig


def build_model_comparison_bar(
    df_compare: pd.DataFrame,
    metric_col: str,
    title: str,
    xaxis_title: str,
    value_format: str,
    higher_is_better: bool,
    selected_model: str,
    theme: str = "dark",
) -> go.Figure:
    """Build a horizontal bar chart comparing all four regression models."""
    palette = _chart_palette(theme)

    plot_df = df_compare.sort_values(
        by=metric_col,
        ascending=higher_is_better,
    ).copy()

    colours = [
        palette["selected"] if model == selected_model else palette["other"]
        for model in plot_df["Model"]
    ]

    if value_format == "currency":
        text_labels = [f"£{v:,.2f}" for v in plot_df[metric_col]]
        hover_tpl = "<b>%{y}</b><br>" + f"{metric_col}: " + "£%{x:,.2f}<extra></extra>"
        tick_prefix = "£"
    else:
        text_labels = [f"{v:.4f}" for v in plot_df[metric_col]]
        hover_tpl = "<b>%{y}</b><br>" + f"{metric_col}: " + "%{x:.4f}<extra></extra>"
        tick_prefix = ""

    fig = go.Figure(
        go.Bar(
            x=plot_df[metric_col],
            y=plot_df["Model"],
            orientation="h",
            marker=dict(color=colours, line=dict(width=0)),
            text=text_labels,
            textposition="outside",
            cliponaxis=False,
            textfont=dict(size=12, color=palette["text"]),
            hovertemplate=hover_tpl,
        )
    )

    max_val = float(plot_df[metric_col].max())
    x_upper = 1.12 if metric_col == "R² Score" else max_val * 1.22

    _apply_common_layout(fig, palette, title, xaxis_title, height=280)
    fig.update_xaxes(range=[0, x_upper], tickprefix=tick_prefix)
    return fig


def build_coefficient_chart(
    coef_df: pd.DataFrame,
    theme: str = "dark",
) -> go.Figure:
    """Build a horizontal diverging bar chart for Linear Regression coefficients."""
    palette = _chart_palette(theme)

    plot_df = coef_df.sort_values(by="Coefficient", ascending=True).copy()
    colours = [
        palette["pos"] if val >= 0 else palette["neg"]
        for val in plot_df["Coefficient"]
    ]
    labels = [f"{val:+.4f}" for val in plot_df["Coefficient"]]

    max_abs = float(plot_df["Coefficient"].abs().max())
    pad = max_abs * 0.24 if max_abs > 0 else 1.0

    fig = go.Figure(
        go.Bar(
            x=plot_df["Coefficient"],
            y=plot_df["Feature"],
            orientation="h",
            marker=dict(color=colours, line=dict(width=0)),
            text=labels,
            textposition="outside",
            cliponaxis=False,
            textfont=dict(size=12, color=palette["text"]),
            hovertemplate="<b>%{y}</b><br>Coefficient: %{x:+.4f}<extra></extra>",
        )
    )

    _apply_common_layout(
        fig,
        palette,
        "Linear Regression Feature Coefficients (Actual Model Weights)",
        "Coefficient Value (Impact on Predicted Revenue per 1-Unit Change)",
        height=320,
    )
    min_val = float(plot_df["Coefficient"].min())
    max_val = float(plot_df["Coefficient"].max())
    x_min = min(-max_abs * 0.22, min_val - pad)
    x_max = max_val + pad

    fig.update_xaxes(
        range=[x_min, x_max],
        zeroline=True,
        zerolinecolor=palette["zero"],
        zerolinewidth=1.5,
    )
    return fig

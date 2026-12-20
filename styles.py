"""Theme CSS definitions for Dark (original purple gradient) and Light (Slate & Teal).

Structured with CSS custom properties so dark and light modes share one layout
stylesheet without duplicated rule blocks or unused classes.
"""

from ui_icons import lucide_data_uri


def _theme_tokens(is_light: bool) -> dict[str, str]:
    """Return CSS custom property values for the active theme."""
    if is_light:
        return {
            "app-bg": "#F3F7F7",
            "header-bg": "rgba(243, 247, 247, 0.92)",
            "sidebar-bg": "#FFFFFF",
            "sidebar-border": "#DCE7E5",
            "card-bg": "#FFFFFF",
            "card-border": "#DCE7E5",
            "card-backdrop": "none",
            "text-primary": "#1E3438",
            "text-secondary": "#647477",
            "text-label": "#1E3438",
            "text-muted": "#647477",
            "accent": "#0F766E",
            "accent-hover": "#115E59",
            "accent-soft": "#D5EFEB",
            "accent-text": "#0F766E",
            "border": "#DCE7E5",
            "input-bg": "#FFFFFF",
            "input-text": "#1E3438",
            "input-border": "#DCE7E5",
            "input-focus-border": "#0F766E",
            "input-placeholder": "#647477",
            "input-btn-color": "#1E3438",
            "input-btn-hover-bg": "#D5EFEB",
            "input-btn-hover-color": "#0F766E",
            "input-disabled-bg": "#F3F7F7",
            "input-disabled-text": "#647477",
            "input-color-scheme": "light",
            "code-bg": "#EEF5F4",
            "code-text": "#0F766E",
            "divider-bg": "#DCE7E5",
            "btn-primary-bg": "#0F766E",
            "btn-primary-hover-bg": "#115E59",
            "btn-primary-text": "#FFFFFF",
            "btn-primary-shadow": "none",
            "btn-primary-hover-shadow": "none",
            "btn-primary-transform": "none",
            "btn-secondary-bg": "#FFFFFF",
            "btn-secondary-hover-bg": "#D5EFEB",
            "btn-secondary-text": "#1E3438",
            "btn-secondary-border": "#DCE7E5",
            "result-bg": "#0F766E",
            "result-text": "#FFFFFF",
            "result-subtext": "rgba(255, 255, 255, 0.85)",
            "result-shadow": "none",
            "tab-list-bg": "#FFFFFF",
            "tab-list-border": "#DCE7E5",
            "tab-text": "#647477",
            "tab-selected-bg": "#D5EFEB",
            "tab-selected-text": "#0F766E",
            "progress-track": "#DCE7E5",
            "progress-fill": "#0F766E",
            "warning-bg": "#FEF3C7",
            "warning-border": "#F59E0B",
            "warning-text": "#92400E",
            "error-bg": "#FEE2E2",
            "error-border": "#EF4444",
            "error-text": "#991B1B",
            "info-bg": "#D5EFEB",
            "info-border": "#99D5CB",
            "info-text": "#1E3438",
            "kpi-bg": "#FFFFFF",
            "kpi-border": "#DCE7E5",
            "kpi-icon-bg": "#D5EFEB",
            "kpi-icon-color": "#0F766E",
            "popover-bg": "#FFFFFF",
            "popover-hover": "#D5EFEB",
            "toggle-off-bg": "#CBD5E1",
        }

    # Dark Mode — preserves the original application's exact purple gradient & palette.
    return {
        "app-bg": "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        "header-bg": "rgba(15, 12, 41, 0.0)",
        "sidebar-bg": "rgba(15, 12, 41, 0.95)",
        "sidebar-border": "rgba(167, 139, 250, 0.2)",
        "card-bg": "rgba(255, 255, 255, 0.05)",
        "card-border": "rgba(255, 255, 255, 0.1)",
        "card-backdrop": "blur(10px)",
        "text-primary": "#f8fafc",
        "text-secondary": "rgba(255, 255, 255, 0.72)",
        "text-label": "rgba(255, 255, 255, 0.85)",
        "text-muted": "rgba(255, 255, 255, 0.6)",
        "accent": "#a78bfa",
        "accent-hover": "#8b5cf6",
        "accent-soft": "rgba(124, 58, 237, 0.25)",
        "accent-text": "#a78bfa",
        "border": "rgba(255, 255, 255, 0.12)",
        "input-bg": "rgba(15, 12, 41, 0.65)",
        "input-text": "#f8fafc",
        "input-border": "rgba(167, 139, 250, 0.25)",
        "input-focus-border": "#a78bfa",
        "input-placeholder": "rgba(226, 232, 240, 0.55)",
        "input-btn-color": "rgba(248, 250, 252, 0.85)",
        "input-btn-hover-bg": "rgba(124, 58, 237, 0.28)",
        "input-btn-hover-color": "#ffffff",
        "input-disabled-bg": "rgba(15, 12, 41, 0.45)",
        "input-disabled-text": "rgba(226, 232, 240, 0.55)",
        "input-color-scheme": "dark",
        "code-bg": "rgba(255, 255, 255, 0.08)",
        "code-text": "#c4b5fd",
        "divider-bg": "linear-gradient(to right, transparent, rgba(167, 139, 250, 0.5), transparent)",
        "btn-primary-bg": "linear-gradient(135deg, #7c3aed, #2563eb)",
        "btn-primary-hover-bg": "linear-gradient(135deg, #7c3aed, #2563eb)",
        "btn-primary-text": "#ffffff",
        "btn-primary-shadow": "0 4px 15px rgba(124, 58, 237, 0.4)",
        "btn-primary-hover-shadow": "0 8px 25px rgba(124, 58, 237, 0.6)",
        "btn-primary-transform": "translateY(-2px)",
        "btn-secondary-bg": "rgba(255, 255, 255, 0.07)",
        "btn-secondary-hover-bg": "rgba(124, 58, 237, 0.28)",
        "btn-secondary-text": "#f8fafc",
        "btn-secondary-border": "rgba(167, 139, 250, 0.35)",
        "result-bg": "linear-gradient(135deg, #7c3aed, #2563eb)",
        "result-text": "#ffffff",
        "result-subtext": "rgba(255, 255, 255, 0.78)",
        "result-shadow": "0 8px 32px rgba(124, 58, 237, 0.4)",
        "tab-list-bg": "rgba(255, 255, 255, 0.04)",
        "tab-list-border": "rgba(255, 255, 255, 0.08)",
        "tab-text": "rgba(255, 255, 255, 0.65)",
        "tab-selected-bg": "rgba(124, 58, 237, 0.4)",
        "tab-selected-text": "#ffffff",
        "progress-track": "rgba(255, 255, 255, 0.12)",
        "progress-fill": "linear-gradient(90deg, #7c3aed, #a78bfa)",
        "warning-bg": "rgba(251, 191, 36, 0.1)",
        "warning-border": "rgba(251, 191, 36, 0.4)",
        "warning-text": "#fbbf24",
        "error-bg": "rgba(239, 68, 68, 0.1)",
        "error-border": "rgba(239, 68, 68, 0.4)",
        "error-text": "#f87171",
        "info-bg": "rgba(124, 58, 237, 0.12)",
        "info-border": "rgba(167, 139, 250, 0.35)",
        "info-text": "#e2e8f0",
        "kpi-bg": "rgba(255, 255, 255, 0.05)",
        "kpi-border": "rgba(255, 255, 255, 0.12)",
        "kpi-icon-bg": "rgba(167, 139, 250, 0.16)",
        "kpi-icon-color": "#c4b5fd",
        "popover-bg": "#1c183b",
        "popover-hover": "rgba(124, 58, 237, 0.3)",
        "toggle-off-bg": "rgba(167, 139, 250, 0.35)",
    }


def _widget_icon_rule(selector: str, icon_name: str, size: int = 16, gap: str = "0.42rem") -> str:
    """Create a CSS ::before rule rendering a Lucide icon via SVG mask."""
    uri = lucide_data_uri(icon_name)
    return (
        f"{selector}::before {{"
        f'content: ""; '
        f"display: inline-block; "
        f"width: {size}px; "
        f"height: {size}px; "
        f"min-width: {size}px; "
        f"margin-right: {gap}; "
        f"vertical-align: -0.18em; "
        f"background-color: currentColor; "
        f'-webkit-mask: url("{uri}") no-repeat center / contain; '
        f'mask: url("{uri}") no-repeat center / contain;'
        f"}}"
    )


def build_stylesheet(theme: str = "dark") -> str:
    """Return the complete Streamlit stylesheet for the selected theme."""
    is_light = theme == "light"
    tokens = _theme_tokens(is_light)
    vars_css = "\n".join(f"        --{k}: {v};" for k, v in tokens.items())

    theme_icon = "sun" if is_light else "moon"
    icon_rules = "\n    ".join(
        [
            _widget_icon_rule('.stTabs [data-baseweb="tab"]:nth-of-type(1) p', "calculator", size=16),
            _widget_icon_rule('.stTabs [data-baseweb="tab"]:nth-of-type(2) p', "chart-no-axes-combined", size=16),
            _widget_icon_rule('.st-key-inp_total_quantity label[data-testid="stWidgetLabel"] p', "shopping-basket", size=15),
            _widget_icon_rule('.st-key-inp_average_price label[data-testid="stWidgetLabel"] p', "tags", size=15),
            _widget_icon_rule('.st-key-inp_number_of_transactions label[data-testid="stWidgetLabel"] p', "receipt-text", size=15),
            _widget_icon_rule('.st-key-inp_number_of_products label[data-testid="stWidgetLabel"] p', "package", size=15),
            _widget_icon_rule('.st-key-inp_average_quantity label[data-testid="stWidgetLabel"] p', "chart-bar", size=15),
            _widget_icon_rule('.st-key-sample_profile_select label[data-testid="stWidgetLabel"] p', "users", size=15),
            _widget_icon_rule('.st-key-theme_toggle label[data-testid="stWidgetLabel"] p', theme_icon, size=15),
            _widget_icon_rule(".st-key-btn_predict button p", "calculator", size=17, gap="0.5rem"),
            _widget_icon_rule(".st-key-btn_download_report button p", "download", size=16, gap="0.45rem"),
            _widget_icon_rule(".st-key-btn_clear_history button p", "trash-2", size=15, gap="0.4rem"),
        ]
    )

    return f"""
<style>
    :root {{
{vars_css}
    }}

    /* Main application background */
    .stApp {{
        background: var(--app-bg) !important;
        color: var(--text-primary);
    }}

    header[data-testid="stHeader"] {{
        background: var(--header-bg) !important;
    }}

    header[data-testid="stHeader"] button,
    [data-testid="stSidebarCollapseButton"] button,
    [data-testid="collapsedControl"] button {{
        color: var(--text-primary) !important;
    }}

    /* Typography */
    .stApp p,
    .stApp li,
    .stApp h1,
    .stApp h2,
    .stApp h3,
    .stApp h4 {{
        color: var(--text-primary);
    }}

    .stApp .stCaption,
    .stApp [data-testid="stCaptionContainer"] p {{
        color: var(--text-muted) !important;
    }}

    .stApp code {{
        background: var(--code-bg) !important;
        color: var(--code-text) !important;
        border: 1px solid var(--border);
        border-radius: 6px;
        padding: 0.1rem 0.4rem;
        font-size: 0.88em;
    }}

    /* Sidebar */
    [data-testid="stSidebar"] {{
        background: var(--sidebar-bg) !important;
        border-right: 1px solid var(--sidebar-border) !important;
    }}

    [data-testid="stSidebar"] p,
    [data-testid="stSidebar"] span,
    [data-testid="stSidebar"] h2,
    [data-testid="stSidebar"] h3 {{
        color: var(--text-primary);
    }}

    [data-testid="stSidebar"] [data-testid="stCaptionContainer"] p {{
        color: var(--text-muted) !important;
    }}

    /* Theme toggle inside sidebar */
    .st-key-theme_toggle {{
        padding: 0.25rem 0 0.1rem 0;
    }}

    .st-key-theme_toggle [data-testid="stCheckbox"] label > div:first-child {{
        background-color: var(--toggle-off-bg);
    }}

    /* Lucide icon helper classes */
    .lucide-icon {{
        flex-shrink: 0;
        display: inline-block;
        vertical-align: middle;
    }}

    .icon-heading {{
        display: flex;
        align-items: center;
        gap: 0.55rem;
        margin: 0.2rem 0 0.55rem 0;
        line-height: 1.25;
        color: var(--text-primary);
    }}

    .icon-heading--page {{
        font-size: 2.35rem;
        font-weight: 700;
        letter-spacing: -0.02em;
    }}

    .icon-heading--sidebar-brand {{
        font-size: 1.38rem;
        font-weight: 700;
    }}

    .icon-heading--sidebar-section {{
        font-size: 1.05rem;
        font-weight: 600;
    }}

    .icon-heading--section {{
        font-size: 1.25rem;
        font-weight: 600;
        margin-top: 0.35rem;
    }}

    .icon-heading .lucide-icon {{
        color: var(--accent-text);
    }}

    /* Divider */
    .custom-divider {{
        height: 1px;
        background: var(--divider-bg);
        margin: 22px 0;
    }}

    /* Input labels & controls */
    label,
    label[data-testid="stWidgetLabel"] p {{
        color: var(--text-label) !important;
        font-weight: 500;
    }}

    html body .stApp [data-testid="stNumberInput"] > div,
    html body .stApp [data-testid="stNumberInput"] [data-testid="stNumberInputContainer"],
    [data-testid="stSelectbox"] [data-baseweb="select"] > div {{
        background-color: var(--input-bg) !important;
        border: 1px solid var(--input-border) !important;
        border-radius: 10px !important;
        color: var(--input-text) !important;
        color-scheme: var(--input-color-scheme);
        box-shadow: none !important;
    }}

    html body .stApp [data-testid="stNumberInput"] [data-testid="stNumberInputContainer"]:focus-within {{
        border-color: var(--input-focus-border) !important;
        box-shadow: 0 0 0 1px var(--input-focus-border) !important;
    }}

    /* Prevent BaseWeb inner wrappers from painting a conflicting background or border */
    html body .stApp [data-testid="stNumberInput"] [data-baseweb="input"],
    html body .stApp [data-testid="stNumberInput"] [data-baseweb="base-input"] {{
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
    }}

    /* Entered values, default values, focus, and autofill states */
    html body .stApp [data-testid="stNumberInput"] input,
    html body .stApp [data-testid="stNumberInput"] input[type="number"],
    html body .stApp [data-testid="stNumberInput"] input[data-testid="stNumberInputField"],
    html body .stApp [data-testid="stNumberInput"] input:hover,
    html body .stApp [data-testid="stNumberInput"] input:focus,
    html body .stApp [data-testid="stNumberInput"] input:active {{
        color: var(--input-text) !important;
        -webkit-text-fill-color: var(--input-text) !important;
        caret-color: var(--input-text) !important;
        background-color: transparent !important;
        opacity: 1 !important;
        color-scheme: var(--input-color-scheme);
    }}

    html body .stApp [data-testid="stNumberInput"] input:-webkit-autofill,
    html body .stApp [data-testid="stNumberInput"] input:-webkit-autofill:hover,
    html body .stApp [data-testid="stNumberInput"] input:-webkit-autofill:focus {{
        -webkit-text-fill-color: var(--input-text) !important;
        box-shadow: 0 0 0 1000px var(--input-bg) inset !important;
        transition: background-color 9999s ease-in-out 0s;
    }}

    /* Placeholder text */
    html body .stApp [data-testid="stNumberInput"] input::placeholder,
    html body .stApp [data-testid="stNumberInput"] input::-webkit-input-placeholder {{
        color: var(--input-placeholder) !important;
        -webkit-text-fill-color: var(--input-placeholder) !important;
        opacity: 1 !important;
    }}

    /* Disabled input state */
    html body .stApp [data-testid="stNumberInput"] input:disabled,
    html body .stApp [data-testid="stNumberInput"] input[disabled] {{
        background-color: var(--input-disabled-bg) !important;
        color: var(--input-disabled-text) !important;
        -webkit-text-fill-color: var(--input-disabled-text) !important;
        opacity: 1 !important;
        cursor: not-allowed !important;
    }}

    /* Plus, minus, and clear buttons + nested SVGs */
    html body .stApp [data-testid="stNumberInput"] button,
    html body .stApp [data-testid="stNumberInputStepDown"],
    html body .stApp [data-testid="stNumberInputStepUp"],
    html body .stApp [data-testid="stNumberInputClearButton"] {{
        color: var(--input-btn-color) !important;
        background-color: transparent !important;
        border: none !important;
        opacity: 1 !important;
        transition: background-color 0.15s ease, color 0.15s ease;
    }}

    html body .stApp [data-testid="stNumberInput"] button svg,
    html body .stApp [data-testid="stNumberInput"] button svg path {{
        color: var(--input-btn-color) !important;
        fill: currentColor !important;
        opacity: 1 !important;
    }}

    html body .stApp [data-testid="stNumberInput"] button:hover:not(:disabled),
    html body .stApp [data-testid="stNumberInputStepDown"]:hover:not(:disabled),
    html body .stApp [data-testid="stNumberInputStepUp"]:hover:not(:disabled),
    html body .stApp [data-testid="stNumberInputClearButton"]:hover:not(:disabled) {{
        background-color: var(--input-btn-hover-bg) !important;
        color: var(--input-btn-hover-color) !important;
    }}

    html body .stApp [data-testid="stNumberInput"] button:hover:not(:disabled) svg,
    html body .stApp [data-testid="stNumberInput"] button:hover:not(:disabled) svg path {{
        color: var(--input-btn-hover-color) !important;
        fill: currentColor !important;
    }}

    html body .stApp [data-testid="stNumberInput"] button:disabled {{
        opacity: 0.4 !important;
        cursor: not-allowed !important;
    }}

    [data-testid="stSelectbox"] [data-baseweb="select"] span,
    [data-testid="stSelectbox"] [data-baseweb="select"] svg {{
        color: var(--input-text) !important;
        fill: var(--input-text) !important;
    }}

    [data-baseweb="popover"] ul {{
        background-color: var(--popover-bg) !important;
        border: 1px solid var(--border) !important;
    }}

    [data-baseweb="popover"] li {{
        color: var(--text-primary) !important;
    }}

    [data-baseweb="popover"] li:hover {{
        background-color: var(--popover-hover) !important;
    }}

    [data-testid="stTooltipIcon"] svg {{
        color: var(--text-muted) !important;
        stroke: var(--text-muted) !important;
    }}

    /* Primary & secondary buttons */
    .st-key-btn_predict button {{
        background: var(--btn-primary-bg) !important;
        color: var(--btn-primary-text) !important;
        border: none !important;
        border-radius: 12px !important;
        font-size: 1.05rem !important;
        font-weight: 600 !important;
        padding: 14px 28px !important;
        transition: all 0.25s ease !important;
        box-shadow: var(--btn-primary-shadow) !important;
    }}

    .st-key-btn_predict button:hover:not(:disabled) {{
        background: var(--btn-primary-hover-bg) !important;
        transform: var(--btn-primary-transform) !important;
        box-shadow: var(--btn-primary-hover-shadow) !important;
    }}

    .st-key-btn_predict button:disabled {{
        opacity: 0.5 !important;
        cursor: not-allowed !important;
        box-shadow: none !important;
        transform: none !important;
    }}

    .st-key-btn_predict button p {{
        color: var(--btn-primary-text) !important;
        font-weight: 600 !important;
        font-size: 1.05rem !important;
        margin: 0 !important;
    }}

    .st-key-btn_download_report button,
    .st-key-btn_clear_history button {{
        background: var(--btn-secondary-bg) !important;
        color: var(--btn-secondary-text) !important;
        border: 1px solid var(--btn-secondary-border) !important;
        border-radius: 10px !important;
        font-weight: 500 !important;
        box-shadow: none !important;
        transition: background-color 0.2s ease, border-color 0.2s ease !important;
    }}

    .st-key-btn_download_report button:hover,
    .st-key-btn_clear_history button:hover {{
        background: var(--btn-secondary-hover-bg) !important;
        border-color: var(--accent) !important;
        color: var(--accent-text) !important;
    }}

    .st-key-btn_download_report button p,
    .st-key-btn_clear_history button p {{
        color: inherit !important;
        margin: 0 !important;
        font-size: 0.92rem !important;
    }}

    /* Tabs */
    .stTabs [data-baseweb="tab-list"] {{
        background: var(--tab-list-bg);
        border: 1px solid var(--tab-list-border);
        border-radius: 12px;
        padding: 4px;
        gap: 4px;
    }}

    .stTabs [data-baseweb="tab"] {{
        color: var(--tab-text) !important;
        border-radius: 8px !important;
        padding: 8px 18px !important;
        height: auto !important;
    }}

    .stTabs [data-baseweb="tab"] p {{
        color: var(--tab-text) !important;
        font-weight: 500 !important;
        margin: 0 !important;
    }}

    .stTabs [aria-selected="true"] {{
        background: var(--tab-selected-bg) !important;
        color: var(--tab-selected-text) !important;
    }}

    .stTabs [aria-selected="true"] p {{
        color: var(--tab-selected-text) !important;
        font-weight: 600 !important;
    }}

    .stTabs [data-baseweb="tab-highlight"] {{
        display: none !important;
    }}

    /* Result card */
    .result-card {{
        background: var(--result-bg);
        border-radius: 20px;
        padding: 32px 28px;
        text-align: center;
        box-shadow: var(--result-shadow);
        margin-top: 16px;
    }}

    .result-eyebrow {{
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.45rem;
        font-size: 0.95rem;
        font-weight: 500;
        color: var(--result-subtext);
        margin: 0 0 8px 0;
    }}

    .result-amount {{
        font-size: 3.1rem;
        font-weight: 800;
        color: var(--result-text);
        margin: 0;
        letter-spacing: -1px;
        line-height: 1.1;
    }}

    .result-label {{
        font-size: 0.95rem;
        color: var(--result-subtext);
        margin: 12px 0 0 0;
    }}

    /* Callout cards */
    .callout-card {{
        display: flex;
        align-items: flex-start;
        gap: 0.65rem;
        border-radius: 12px;
        padding: 14px 16px;
        margin-top: 12px;
        font-size: 0.94rem;
        line-height: 1.5;
    }}

    .callout-card .lucide-icon {{
        margin-top: 2px;
    }}

    .callout-card--warning {{
        background: var(--warning-bg);
        border: 1px solid var(--warning-border);
        color: var(--warning-text);
    }}

    .callout-card--error {{
        background: var(--error-bg);
        border: 1px solid var(--error-border);
        color: var(--error-text);
    }}

    .callout-card--info {{
        background: var(--info-bg);
        border: 1px solid var(--info-border);
        color: var(--info-text);
    }}

    /* Derived metrics (Tab 1) */
    [data-testid="stMetric"] {{
        background: var(--card-bg);
        border: 1px solid var(--card-border);
        border-radius: 14px;
        padding: 14px 16px;
        backdrop-filter: var(--card-backdrop);
    }}

    [data-testid="stMetricValue"] {{
        font-size: 1.55rem !important;
        color: var(--accent-text) !important;
        font-weight: 700 !important;
    }}

    [data-testid="stMetricLabel"] p {{
        color: var(--text-secondary) !important;
        font-size: 0.85rem !important;
    }}

    /* Equal-width KPI cards (Tab 2) */
    .kpi-grid {{
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
        margin-top: 6px;
    }}

    .kpi-card {{
        background: var(--kpi-bg);
        border: 1px solid var(--kpi-border);
        border-radius: 16px;
        padding: 20px 22px;
        backdrop-filter: var(--card-backdrop);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-height: 158px;
    }}

    .kpi-card__top {{
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
    }}

    .kpi-card__label {{
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--text-secondary);
        margin: 0;
    }}

    .kpi-card__icon {{
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background: var(--kpi-icon-bg);
        color: var(--kpi-icon-color);
        flex-shrink: 0;
    }}

    .kpi-card__value {{
        font-size: 2.05rem;
        font-weight: 700;
        color: var(--text-primary);
        letter-spacing: -0.02em;
        line-height: 1.15;
        margin: 0 0 8px 0;
    }}

    .kpi-card__desc {{
        font-size: 0.84rem;
        color: var(--text-secondary);
        line-height: 1.45;
        margin: 0;
    }}

    .kpi-progress {{
        margin-top: 12px;
    }}

    .kpi-progress__track {{
        width: 100%;
        height: 6px;
        background: var(--progress-track);
        border-radius: 999px;
        overflow: hidden;
    }}

    .kpi-progress__fill {{
        height: 100%;
        background: var(--progress-fill);
        border-radius: 999px;
    }}

    /* Sample profile container */
    .st-key-profile_box {{
        background: var(--card-bg) !important;
        border: 1px solid var(--card-border) !important;
        border-radius: 14px !important;
        padding: 14px 18px 12px 18px !important;
        margin-bottom: 18px !important;
        backdrop-filter: var(--card-backdrop);
    }}

    /* Note strip */
    .note-inline {{
        display: flex;
        align-items: center;
        gap: 0.45rem;
        font-size: 0.84rem;
        color: var(--text-muted);
        margin: 6px 0 0 0;
    }}

    /* Dataframe border polish */
    [data-testid="stDataFrame"] {{
        border: 1px solid var(--card-border);
        border-radius: 12px;
        overflow: hidden;
    }}

    /* Lucide icon bindings for native Streamlit widgets */
    {icon_rules}

    /* Responsive adjustments */
    @media (max-width: 1024px) {{
        .kpi-grid {{
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 12px;
        }}
        .kpi-card__value {{
            font-size: 1.7rem;
        }}
        .icon-heading--page {{
            font-size: 1.95rem;
        }}
    }}

    @media (max-width: 768px) {{
        .kpi-grid {{
            grid-template-columns: 1fr;
        }}
        .kpi-card {{
            min-height: auto;
        }}
        .icon-heading--page {{
            font-size: 1.6rem;
        }}
        .result-card {{
            padding: 24px 18px;
        }}
        .result-amount {{
            font-size: 2.3rem;
        }}
        .stTabs [data-baseweb="tab"] {{
            padding: 8px 12px !important;
        }}
    }}
</style>
"""

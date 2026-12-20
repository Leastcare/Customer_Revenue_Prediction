"""Minimal 5-second analytics splash screen for Customer Revenue Prediction.

Mounts a lightweight, style-isolated Streamlit v2 custom component using pure
CSS and inline SVG (no 3D libraries, no external CDN, no extra dependencies).
Transitions automatically after 5 seconds or immediately via Skip Intro.
"""

from pathlib import Path

import streamlit as st

ASSETS_DIR = Path(__file__).resolve().parent / "assets"
SPLASH_CSS_PATH = ASSETS_DIR / "splash_styles.css"
SPLASH_JS_PATH = ASSETS_DIR / "splash.js"

# Suppress Streamlit chrome while the full-viewport splash screen is active.
_SPLASH_HOST_CSS = """
<style>
    [data-testid="stSidebar"],
    [data-testid="collapsedControl"],
    header[data-testid="stHeader"] {
        display: none !important;
    }
    .stMainBlockContainer,
    [data-testid="stMainBlockContainer"],
    .block-container {
        padding: 0 !important;
        margin: 0 !important;
        max-width: 100vw !important;
    }
    .stApp {
        overflow: hidden !important;
    }
</style>
"""


def _noop() -> None:
    """No-op callback so Streamlit routes the transient exit trigger."""


@st.cache_resource
def _get_splash_component():
    """Register the Streamlit v2 splash component once per server process."""
    if not hasattr(st.components, "v2"):
        return None

    css_text = SPLASH_CSS_PATH.read_text(encoding="utf-8")
    js_text = SPLASH_JS_PATH.read_text(encoding="utf-8")

    return st.components.v2.component(
        "crp_minimal_splash",
        css=css_text,
        js=js_text,
        isolate_styles=True,
    )


def render_splash_if_needed(meta: dict | None = None) -> bool:
    """Render the minimal splash screen on fresh visits or page refreshes.

    Returns True while the splash screen is active (caller should stop),
    or False once dismissed or completed for the current session.
    """
    if "splash_completed" not in st.session_state:
        st.session_state["splash_completed"] = False

    if st.session_state["splash_completed"]:
        return False

    splash_component = _get_splash_component()
    if splash_component is None:
        st.session_state["splash_completed"] = True
        return False

    active_theme = "light" if st.session_state.get("theme_toggle", False) else "dark"

    st.markdown(_SPLASH_HOST_CSS, unsafe_allow_html=True)

    result = splash_component(
        key="crp_minimal_splash_instance",
        data={"theme": active_theme},
        on_entered_change=_noop,
    )

    if result and result.get("entered"):
        st.session_state["splash_completed"] = True
        st.rerun()

    return True

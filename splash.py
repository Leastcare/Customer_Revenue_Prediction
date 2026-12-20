"""Cinematic 3D Revenue Intelligence Factory splash screen for Streamlit.

Mounts a full-viewport, style-isolated Streamlit v2 custom component running
a procedural Three.js WebGL factory construction sequence (with an automatic
animated SVG fallback for reduced motion, offline CDN, or WebGL unavailability).
"""

from pathlib import Path

import streamlit as st

from ui_icons import lucide_svg

ASSETS_DIR = Path(__file__).resolve().parent / "assets"
SPLASH_CSS_PATH = ASSETS_DIR / "splash_styles.css"
SPLASH_JS_PATH = ASSETS_DIR / "splash.js"

# Minimal chrome suppression while the full-viewport splash screen is active.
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
    """No-op callback so Streamlit routes transient v2 triggers back to Python."""


@st.cache_resource
def _get_splash_component():
    """Register the Streamlit v2 splash component once per server process."""
    if not hasattr(st.components, "v2"):
        return None

    css_text = SPLASH_CSS_PATH.read_text(encoding="utf-8")
    js_text = SPLASH_JS_PATH.read_text(encoding="utf-8")

    return st.components.v2.component(
        "revenue_intelligence_factory_splash",
        css=css_text,
        js=js_text,
        isolate_styles=True,
    )


def render_splash_if_needed(meta: dict) -> bool:
    """Render the splash screen on fresh visits.

    Returns True when the splash screen is currently displayed (caller should
    call ``st.stop()``), or False once the user has entered the factory for
    the active session.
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

    # Hide Streamlit chrome behind the full-viewport splash screen.
    st.markdown(_SPLASH_HOST_CSS, unsafe_allow_html=True)

    result = splash_component(
        key="rif_splash_screen",
        data={
            "theme": active_theme,
            "model_name": meta.get("algorithm", "Linear Regression"),
            "n_features": int(meta.get("n_features", 5)),
            "arrow_svg": lucide_svg("arrow-right", size=17),
            "sun_svg": lucide_svg("sun", size=16),
            "moon_svg": lucide_svg("moon", size=16),
            "logo_svg": lucide_svg("wallet", size=15),
        },
        on_entered_change=_noop,
        on_theme_change=_noop,
    )

    if result:
        new_theme = result.get("theme")
        if new_theme in ("light", "dark"):
            st.session_state["theme_toggle"] = new_theme == "light"

        if result.get("entered"):
            st.session_state["splash_completed"] = True
            st.rerun()

    return True

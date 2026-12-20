"""Cinematic 5-second 3D Revenue Intelligence Factory splash screen.

Mounts a full-viewport, style-isolated Streamlit v2 custom component running
a compressed 5-second procedural Three.js WebGL factory sequence (with an
automatic animated SVG fallback). Transitions automatically to the dashboard
after 5 seconds with no user interaction required.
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
    """No-op callback so Streamlit routes the transient auto-exit trigger."""


@st.cache_resource
def _get_splash_component():
    """Register the Streamlit v2 splash component once per server process."""
    if not hasattr(st.components, "v2"):
        return None

    css_text = SPLASH_CSS_PATH.read_text(encoding="utf-8")
    js_text = SPLASH_JS_PATH.read_text(encoding="utf-8")

    return st.components.v2.component(
        "revenue_intelligence_factory_splash_v2",
        css=css_text,
        js=js_text,
        isolate_styles=True,
    )


def render_splash_if_needed(meta: dict) -> bool:
    """Render the 5-second splash screen on fresh visits or page refreshes.

    Returns True while the splash screen is active (caller should stop),
    or False once the 5-second transition has completed for this session.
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
            "logo_svg": lucide_svg("wallet", size=15),
        },
        on_entered_change=_noop,
    )

    if result and result.get("entered"):
        st.session_state["splash_completed"] = True
        st.rerun()

    return True

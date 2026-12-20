/* Customer Revenue Prediction — Minimal 5-Second Analytics Splash Screen
 * Streamlit components.v2 ES module.
 *
 * Pure inline SVG + CSS animation timeline (no 3D libraries, no external CDN).
 * Coordinates a single-fire transition guard so Skip Intro and the 5-second
 * automatic timeout can never conflict or trigger duplicate reruns.
 */

const MAX_DURATION_MS = 5000;
const FADE_START_MS = 4650;

function buildSplashMarkup() {
  return `
    <button type="button" class="sp-skip" data-role="skip">Skip Intro</button>

    <div class="sp-stage">
      <div class="sp-diagram-wrap">
        <svg class="sp-svg" viewBox="0 0 880 284" fill="none" xmlns="http://www.w3.org/2000/svg"
             role="img" aria-label="Customer Data flows into five input features, then into Linear Regression, producing Revenue Prediction">

          <!-- Stage 01: Minimal outer schematic frame -->
          <rect class="sp-outline-draw" pathLength="1" x="12" y="14" width="856" height="256" rx="10" stroke-width="1"/>
          <line class="sp-outline-draw" pathLength="1" x1="12" y1="42" x2="868" y2="42" stroke-width="0.75" stroke-opacity="0.55"/>

          <!-- Subtle structural divider ticks -->
          <g class="sp-outline" stroke="var(--line-muted)" stroke-width="1" stroke-dasharray="3 4">
            <line x1="184" y1="54" x2="184" y2="254"/>
            <line x1="472" y1="54" x2="472" y2="254"/>
            <line x1="690" y1="54" x2="690" y2="254"/>
          </g>

          <!-- Column stage headers -->
          <g class="sp-outline">
            <text class="sp-label-sub" x="98" y="32" text-anchor="middle">Source</text>
            <text class="sp-label-sub" x="330" y="32" text-anchor="middle">Input Features</text>
            <text class="sp-label-sub" x="581" y="32" text-anchor="middle">Model</text>
            <text class="sp-label-sub" x="783" y="32" text-anchor="middle">Output</text>
          </g>

          <!-- Node 1: Customer Data schematic -->
          <g class="sp-outline">
            <rect x="44" y="102" width="108" height="96" rx="6" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.15"/>
            <line x1="64" y1="128" x2="132" y2="128" stroke="var(--line-muted)" stroke-width="1.5"/>
            <line x1="64" y1="142" x2="118" y2="142" stroke="var(--line-muted)" stroke-width="1.5"/>
            <line x1="64" y1="156" x2="128" y2="156" stroke="var(--line-muted)" stroke-width="1.5"/>
            <line x1="64" y1="170" x2="110" y2="170" stroke="var(--accent)" stroke-width="1.5"/>
            <circle cx="152" cy="150" r="3" fill="var(--line-strong)"/>
            <text class="sp-label-main" x="98" y="187" text-anchor="middle">Customer Data</text>
          </g>

          <!-- Stage 03: Intake trunk connectors -> Five features -->
          <g fill="none" stroke-width="1.05" stroke-linecap="round">
            <path class="sp-connector sp-conn-in" pathLength="1" d="M 155 150 C 194 150, 194 74, 224 74"/>
            <path class="sp-connector sp-conn-in" pathLength="1" d="M 155 150 C 194 150, 194 112, 224 112"/>
            <path class="sp-connector sp-conn-in" pathLength="1" d="M 155 150 L 224 150"/>
            <path class="sp-connector sp-conn-in" pathLength="1" d="M 155 150 C 194 150, 194 188, 224 188"/>
            <path class="sp-connector sp-conn-in" pathLength="1" d="M 155 150 C 194 150, 194 226, 224 226"/>
          </g>

          <!-- Stage 02: Five actual input-feature indicators -->
          <!-- 1. Total Quantity -->
          <g class="sp-feature sp-feature-1">
            <rect x="224" y="59" width="212" height="30" rx="4" fill="var(--surface)" stroke="var(--line-muted)" stroke-width="1"/>
            <g transform="translate(236, 68)" stroke="var(--accent)" stroke-width="1.25">
              <line x1="0" y1="12" x2="0" y2="7"/>
              <line x1="4.5" y1="12" x2="4.5" y2="3"/>
              <line x1="9" y1="12" x2="9" y2="0"/>
            </g>
            <text class="sp-label-feature" x="256" y="78">Total Quantity</text>
          </g>

          <!-- 2. Average Price -->
          <g class="sp-feature sp-feature-2">
            <rect x="224" y="97" width="212" height="30" rx="4" fill="var(--surface)" stroke="var(--line-muted)" stroke-width="1"/>
            <g transform="translate(236, 106)" stroke="var(--accent)" stroke-width="1.2">
              <polygon points="5,0 10,6 5,12 0,6" fill="none"/>
            </g>
            <text class="sp-label-feature" x="256" y="116">Average Price</text>
          </g>

          <!-- 3. Number of Transactions -->
          <g class="sp-feature sp-feature-3">
            <rect x="224" y="135" width="212" height="30" rx="4" fill="var(--surface)" stroke="var(--line-muted)" stroke-width="1"/>
            <g transform="translate(236, 144)" stroke="var(--accent)" stroke-width="1.2">
              <line x1="0" y1="2" x2="10" y2="2"/>
              <line x1="0" y1="6" x2="10" y2="6"/>
              <line x1="0" y1="10" x2="7" y2="10"/>
            </g>
            <text class="sp-label-feature" x="256" y="154">Number of Transactions</text>
          </g>

          <!-- 4. Number of Products -->
          <g class="sp-feature sp-feature-4">
            <rect x="224" y="173" width="212" height="30" rx="4" fill="var(--surface)" stroke="var(--line-muted)" stroke-width="1"/>
            <g transform="translate(236, 182)" stroke="var(--accent)" stroke-width="1.15" fill="none">
              <rect x="0" y="0" width="4.2" height="4.2"/>
              <rect x="6" y="0" width="4.2" height="4.2"/>
              <rect x="0" y="6" width="4.2" height="4.2"/>
              <rect x="6" y="6" width="4.2" height="4.2"/>
            </g>
            <text class="sp-label-feature" x="256" y="192">Number of Products</text>
          </g>

          <!-- 5. Average Quantity -->
          <g class="sp-feature sp-feature-5">
            <rect x="224" y="211" width="212" height="30" rx="4" fill="var(--surface)" stroke="var(--line-muted)" stroke-width="1"/>
            <g transform="translate(236, 220)" stroke="var(--accent)" stroke-width="1.25">
              <line x1="0" y1="6" x2="10" y2="6"/>
              <circle cx="5" cy="6" r="2.1" fill="var(--accent)"/>
            </g>
            <text class="sp-label-feature" x="256" y="230">Average Quantity</text>
          </g>

          <!-- Stage 03: Connecting lines from 5 features -> Linear Regression -->
          <g fill="none" stroke-width="1.15" stroke-linecap="round">
            <path class="sp-connector sp-conn-f1" pathLength="1" d="M 436 74 C 468 74, 470 150, 498 150"/>
            <path class="sp-connector sp-conn-f2" pathLength="1" d="M 436 112 C 468 112, 470 150, 498 150"/>
            <path class="sp-connector sp-conn-f3" pathLength="1" d="M 436 150 L 498 150"/>
            <path class="sp-connector sp-conn-f4" pathLength="1" d="M 436 188 C 468 188, 470 150, 498 150"/>
            <path class="sp-connector sp-conn-f5" pathLength="1" d="M 436 226 C 468 226, 470 150, 498 150"/>
          </g>

          <!-- Stage 04: Linear Regression Model (axes + scatter + best-fit line) -->
          <g>
            <rect class="sp-model-box" x="498" y="92" width="166" height="116" rx="8" stroke-width="1.3"/>
            <!-- Subtle axes -->
            <g class="sp-outline" stroke="var(--line-muted)" stroke-width="1">
              <line x1="528" y1="114" x2="528" y2="176"/>
              <line x1="528" y1="176" x2="634" y2="176"/>
            </g>
            <!-- Scatter observations -->
            <circle class="sp-scatter" cx="542" cy="162" r="2.5"/>
            <circle class="sp-scatter" cx="558" cy="156" r="2.5"/>
            <circle class="sp-scatter" cx="574" cy="143" r="2.5"/>
            <circle class="sp-scatter" cx="591" cy="140" r="2.5"/>
            <circle class="sp-scatter" cx="608" cy="127" r="2.5"/>
            <circle class="sp-scatter" cx="624" cy="122" r="2.5"/>
            <!-- Fitted regression line -->
            <line class="sp-fit-line" pathLength="1" x1="533" y1="169" x2="630" y2="118" stroke-width="1.85" stroke-linecap="round"/>
            <text class="sp-label-main" x="581" y="196" text-anchor="middle">Linear Regression</text>
          </g>

          <!-- Connecting line: Linear Regression -> Revenue Prediction -->
          <path class="sp-connector sp-conn-out" pathLength="1" d="M 664 150 L 714 150" stroke-width="1.3" stroke-linecap="round"/>

          <!-- Output node: Revenue Prediction -->
          <g>
            <rect class="sp-output-box" x="714" y="102" width="138" height="96" rx="6" stroke-width="1.25"/>
            <polyline class="sp-output-line" pathLength="1" points="738,162 758,154 778,147 800,134 824,121" fill="none" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
            <circle class="sp-output-dot" cx="824" cy="121" r="3.2"/>
            <text class="sp-label-main" x="783" y="185" text-anchor="middle">Revenue Prediction</text>
          </g>
        </svg>
      </div>

      <!-- Stage 05: Minimal Branding -->
      <div class="sp-brand">
        <h1 class="sp-title">Customer Revenue Prediction</h1>
        <p class="sp-tagline">Where customer data becomes revenue intelligence.</p>
      </div>
    </div>

    <div class="sp-progress" aria-hidden="true">
      <div class="sp-progress-bar"></div>
    </div>
  `;
}

export default function (component) {
  const { data, parentElement, setTriggerValue } = component;

  // Prevent re-initializing on stray reruns while splash is active.
  if (parentElement.__spActive) {
    return parentElement.__spCleanup;
  }
  parentElement.__spActive = true;

  const root = document.createElement("div");
  root.className = "sp-root";
  root.setAttribute("data-theme", data && data.theme === "light" ? "light" : "dark");
  root.innerHTML = buildSplashMarkup();
  parentElement.appendChild(root);

  const skipBtn = root.querySelector('[data-role="skip"]');
  let exited = false;
  let fadeTimer = null;
  let exitTimer = null;

  const clearTimers = () => {
    if (fadeTimer !== null) {
      clearTimeout(fadeTimer);
      fadeTimer = null;
    }
    if (exitTimer !== null) {
      clearTimeout(exitTimer);
      exitTimer = null;
    }
  };

  // Single-fire transition guard so Skip Intro and 5s timeout never conflict.
  const finish = (immediate) => {
    if (exited) return;
    exited = true;
    clearTimers();
    if (immediate) {
      root.style.transition = "none";
    }
    root.classList.add("is-exiting");
    setTriggerValue("entered", true);
  };

  const onSkipClick = (e) => {
    e.preventDefault();
    finish(true);
  };

  skipBtn.addEventListener("click", onSkipClick);

  fadeTimer = setTimeout(() => {
    if (!exited) root.classList.add("is-exiting");
  }, FADE_START_MS);

  exitTimer = setTimeout(() => {
    finish(false);
  }, MAX_DURATION_MS);

  const cleanup = () => {
    exited = true;
    clearTimers();
    skipBtn.removeEventListener("click", onSkipClick);
    if (root.parentNode) {
      root.parentNode.removeChild(root);
    }
    delete parentElement.__spActive;
    delete parentElement.__spCleanup;
  };

  parentElement.__spCleanup = cleanup;
  return cleanup;
}

/* Customer Revenue Prediction — 3-Second Isometric Factory Intro
 * Streamlit components.v2 ES module.
 *
 * Layered isometric metallic industrial SVG with CSS mechanical motion.
 * Single-fire exit guard guarantees Skip Intro and the 3-second automatic
 * transition never conflict.
 */

const MAX_DURATION_MS = 3000;
const FADE_START_MS = 2740;

function buildFactoryMarkup() {
  return `
    <button type="button" class="fx-skip" data-role="skip">Skip Intro</button>

    <div class="fx-stage">
      <svg class="fx-svg" viewBox="0 0 820 390" fill="none" xmlns="http://www.w3.org/2000/svg"
           role="img" aria-label="Animated factory building the Customer Revenue Prediction pipeline">
        <defs>
          <linearGradient id="fxTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--metal-top-hi)"/>
            <stop offset="100%" stop-color="var(--metal-top)"/>
          </linearGradient>
          <linearGradient id="fxDeckLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="var(--accent-deep)" stop-opacity="0.25"/>
            <stop offset="50%" stop-color="var(--accent)" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="var(--accent-deep)" stop-opacity="0.25"/>
          </linearGradient>
          <filter id="fxSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <!-- Ambient ground shadow -->
        <polygon class="fx-shadow" points="410,362 96,216 410,70 724,216" fill="var(--floor-shadow)"/>

        <!-- 0.0–1.0s: Foundation platforms -->
        <g class="fx-foundation">
          <!-- Lower heavy plinth -->
          <polygon points="410,78 708,216 410,354 112,216" fill="url(#fxTopGrad)" stroke="var(--metal-dark)" stroke-width="1"/>
          <polygon points="112,216 410,354 410,372 112,234" fill="var(--metal-left)"/>
          <polygon points="708,216 410,354 410,372 708,234" fill="var(--metal-right)"/>

          <!-- Illuminated foundation trim strips -->
          <polygon class="fx-trim" points="122,226 410,359 410,362 122,229"/>
          <polygon class="fx-trim" points="698,226 410,359 410,362 698,229"/>

          <!-- Recessed inner deck grid lines -->
          <g stroke="var(--metal-dark)" stroke-opacity="0.28" stroke-width="1">
            <line x1="208" y1="171" x2="506" y2="309"/>
            <line x1="308" y1="125" x2="606" y2="263"/>
            <line x1="212" y1="262" x2="510" y2="124"/>
            <line x1="312" y1="308" x2="610" y2="170"/>
          </g>

          <!-- Elevated central machine pad -->
          <polygon points="410,148 518,198 410,248 302,198" fill="var(--metal-top-hi)" stroke="var(--metal-dark)" stroke-width="0.9"/>
          <polygon points="302,198 410,248 410,257 302,207" fill="var(--metal-left)"/>
          <polygon points="518,198 410,248 410,257 518,207" fill="var(--metal-right)"/>
        </g>

        <!-- 0.35–0.9s: Rear structural gantry portal beams -->
        <g class="fx-beams">
          <!-- Left rear column -->
          <polygon points="274,64 286,58 298,64 286,70" fill="var(--beam-top)"/>
          <polygon points="274,64 286,70 286,158 274,152" fill="var(--metal-left)"/>
          <polygon points="298,64 286,70 286,158 298,152" fill="var(--beam-side)"/>
          <!-- Right rear column -->
          <polygon points="522,64 534,58 546,64 534,70" fill="var(--beam-top)"/>
          <polygon points="522,64 534,70 534,158 522,152" fill="var(--metal-left)"/>
          <polygon points="546,64 534,70 534,158 546,152" fill="var(--beam-side)"/>
          <!-- Overhead steel cross-beam -->
          <polygon points="286,56 534,56 542,61 278,61" fill="var(--metal-top-hi)"/>
          <polygon points="278,61 542,61 542,74 278,74" fill="var(--beam-side)"/>
          <!-- Subtle diagonal cross-bracing -->
          <g stroke="var(--metal-top)" stroke-width="1.2" stroke-opacity="0.7">
            <line x1="296" y1="62" x2="338" y2="73"/>
            <line x1="338" y1="62" x2="380" y2="73"/>
            <line x1="440" y1="62" x2="482" y2="73"/>
            <line x1="482" y1="62" x2="524" y2="73"/>
          </g>
          <line x1="290" y1="74" x2="530" y2="74" stroke="url(#fxDeckLine)" stroke-width="1.5"/>
        </g>

        <!-- 0.5–1.0s: Compact incoming conveyor belt on lower-left -->
        <g class="fx-conveyor-assembly">
          <polygon points="154,232 232,187 254,199 176,244" fill="var(--metal-dark)" stroke="var(--metal-dark)" stroke-width="0.8"/>
          <polygon points="154,232 176,244 176,254 154,242" fill="var(--metal-left)"/>
          <polygon points="176,244 254,199 254,209 176,254" fill="var(--metal-right)"/>
          <!-- Moving conveyor belt slats -->
          <line class="fx-belt-slats" x1="166" y1="238" x2="243" y2="193" stroke="var(--accent)" stroke-width="12" stroke-opacity="0.34"/>
          <!-- Moving data crates -->
          <g class="fx-crate-1">
            <polygon points="174,225 182,220 190,225 182,230" fill="var(--metal-top-hi)"/>
            <polygon points="174,225 182,230 182,237 174,232" fill="var(--accent-deep)"/>
            <polygon points="190,225 182,230 182,237 190,232" fill="var(--accent)"/>
          </g>
          <g class="fx-crate-2">
            <polygon points="174,225 182,220 190,225 182,230" fill="var(--metal-top-hi)"/>
            <polygon points="174,225 182,230 182,237 174,232" fill="var(--metal-left)"/>
            <polygon points="190,225 182,230 182,237 190,232" fill="var(--accent)"/>
          </g>
        </g>

        <!-- 1.3–1.9s: Thin recessed conduit beds + illuminated data pipelines -->
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <!-- Conduit beds -->
          <path class="fx-pipe-bed" d="M 272 288 L 328 260 L 368 228" stroke-width="4.2"/>
          <path class="fx-pipe-bed" d="M 250 162 L 316 162 L 352 184" stroke-width="4.2"/>
          <path class="fx-pipe-bed" d="M 392 126 L 402 152" stroke-width="4.2"/>
          <path class="fx-pipe-bed" d="M 552 282 L 494 258 L 456 226" stroke-width="4.2"/>
          <path class="fx-pipe-bed" d="M 578 164 L 508 164 L 468 184" stroke-width="4.2"/>
          <path class="fx-pipe-bed" d="M 484 214 L 622 214" stroke-width="4.6"/>

          <!-- Illuminated active pipelines -->
          <path class="fx-pipe-glow fx-p1" pathLength="1" d="M 272 288 L 328 260 L 368 228" stroke-width="1.8" filter="url(#fxSoftGlow)"/>
          <path class="fx-pipe-glow fx-p2" pathLength="1" d="M 250 162 L 316 162 L 352 184" stroke-width="1.8" filter="url(#fxSoftGlow)"/>
          <path class="fx-pipe-glow fx-p3" pathLength="1" d="M 392 126 L 402 152" stroke-width="1.8" filter="url(#fxSoftGlow)"/>
          <path class="fx-pipe-glow fx-p4" pathLength="1" d="M 552 282 L 494 258 L 456 226" stroke-width="1.8" filter="url(#fxSoftGlow)"/>
          <path class="fx-pipe-glow fx-p5" pathLength="1" d="M 578 164 L 508 164 L 468 184" stroke-width="1.8" filter="url(#fxSoftGlow)"/>
          <path class="fx-pipe-glow fx-pout" pathLength="1" d="M 484 214 L 622 214" stroke-width="2.1" filter="url(#fxSoftGlow)"/>

          <!-- Light pulse traveling through connected structure (2.0–3.0s) -->
          <path class="fx-pulse" pathLength="1" d="M 272 288 L 328 260 L 368 228"/>
          <path class="fx-pulse" pathLength="1" d="M 250 162 L 316 162 L 352 184"/>
          <path class="fx-pulse" pathLength="1" d="M 392 126 L 402 152"/>
          <path class="fx-pulse" pathLength="1" d="M 552 282 L 494 258 L 456 226"/>
          <path class="fx-pulse" pathLength="1" d="M 578 164 L 508 164 L 468 184"/>
        </g>

        <!-- 1.0–2.0s: Five compact distinct processing stations -->
        <!-- Station 1: Total Quantity (stacked isometric cargo blocks) -->
        <g class="fx-station fx-s1">
          <polygon points="246,262 284,280 246,298 208,280" fill="var(--metal-top-hi)"/>
          <polygon points="208,280 246,298 246,312 208,294" fill="var(--metal-left)"/>
          <polygon points="284,280 246,298 246,312 284,294" fill="var(--metal-right)"/>
          <!-- Stacked metallic blocks -->
          <g>
            <polygon points="236,266 248,260 260,266 248,272" fill="var(--metal-top-hi)"/>
            <polygon points="236,266 248,272 248,284 236,278" fill="var(--metal-left)"/>
            <polygon points="260,266 248,272 248,284 260,278" fill="var(--accent-deep)"/>
            <polygon points="238,253 248,248 258,253 248,258" fill="var(--metal-top-hi)"/>
            <polygon points="238,253 248,258 248,268 238,263" fill="var(--accent)"/>
            <polygon points="258,253 248,258 248,268 258,263" fill="var(--metal-right)"/>
          </g>
          <text class="fx-st-label" x="246" y="328" text-anchor="middle">Total Quantity</text>
        </g>

        <!-- Station 2: Average Price (precision gauge turret) -->
        <g class="fx-station fx-s2">
          <polygon points="224,142 258,158 224,174 190,158" fill="var(--metal-top-hi)"/>
          <polygon points="190,158 224,174 224,190 190,174" fill="var(--metal-left)"/>
          <polygon points="258,158 224,174 224,190 258,174" fill="var(--metal-right)"/>
          <!-- Circular gauge face -->
          <circle cx="224" cy="142" r="14" fill="var(--glass-bg)" stroke="var(--accent)" stroke-width="1.4"/>
          <line class="fx-needle" x1="224" y1="142" x2="224" y2="132" stroke="var(--text)" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="224" cy="142" r="2" fill="var(--accent)"/>
          <text class="fx-st-label" x="224" y="121" text-anchor="middle">Average Price</text>
        </g>

        <!-- Station 3: Number of Transactions (rotating counter drum) -->
        <g class="fx-station fx-s3">
          <polygon points="392,100 426,116 392,132 358,116" fill="var(--metal-top-hi)"/>
          <polygon points="358,116 392,132 392,144 358,128" fill="var(--metal-left)"/>
          <polygon points="426,116 392,132 392,144 426,128" fill="var(--metal-right)"/>
          <circle cx="392" cy="100" r="12" fill="var(--glass-bg)" stroke="var(--metal-top-hi)" stroke-width="1.3"/>
          <circle class="fx-drum-ticks" cx="392" cy="100" r="8" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 3.4"/>
          <text class="fx-st-label" x="392" y="83" text-anchor="middle">Transactions</text>
        </g>

        <!-- Station 4: Number of Products (sorting carousel) -->
        <g class="fx-station fx-s4">
          <polygon points="574,262 612,280 574,298 536,280" fill="var(--metal-top-hi)"/>
          <polygon points="536,280 574,298 574,312 536,294" fill="var(--metal-left)"/>
          <polygon points="612,280 574,298 574,312 612,294" fill="var(--metal-right)"/>
          <g class="fx-carousel">
            <rect x="564" y="256" width="8" height="8" fill="var(--accent)"/>
            <circle cx="582" cy="264" r="4" fill="var(--metal-top-hi)"/>
            <polygon points="574,244 579,252 569,252" fill="var(--text)"/>
          </g>
          <text class="fx-st-label" x="574" y="328" text-anchor="middle">Products</text>
        </g>

        <!-- Station 5: Average Quantity (twin volumetric level tubes) -->
        <g class="fx-station fx-s5">
          <polygon points="598,142 632,158 598,174 564,158" fill="var(--metal-top-hi)"/>
          <polygon points="564,158 598,174 598,190 564,174" fill="var(--metal-left)"/>
          <polygon points="632,158 598,174 598,190 632,174" fill="var(--metal-right)"/>
          <rect x="586" y="128" width="9" height="26" rx="2" fill="var(--glass-bg)" stroke="var(--metal-top-hi)" stroke-width="1"/>
          <rect class="fx-level-a" x="588" y="132" width="5" height="20" rx="1" fill="var(--accent)"/>
          <rect x="601" y="128" width="9" height="26" rx="2" fill="var(--glass-bg)" stroke="var(--metal-top-hi)" stroke-width="1"/>
          <rect class="fx-level-b" x="603" y="132" width="5" height="20" rx="1" fill="var(--accent)"/>
          <text class="fx-st-label" x="598" y="121" text-anchor="middle">Avg Quantity</text>
        </g>

        <!-- 2.0–3.0s: Central Linear Regression Processing Unit -->
        <g class="fx-core">
          <!-- Heavy machined isometric housing -->
          <polygon points="410,128 486,164 410,200 334,164" fill="var(--metal-top-hi)" stroke="var(--metal-dark)" stroke-width="1"/>
          <polygon points="334,164 410,200 410,242 334,206" fill="var(--metal-left)" stroke="var(--metal-dark)" stroke-width="0.9"/>
          <polygon points="486,164 410,200 410,242 486,206" fill="var(--metal-right)" stroke="var(--metal-dark)" stroke-width="0.9"/>

          <!-- Recessed side status LED bars (exact isometric face alignment) -->
          <polygon class="fx-core-led" points="348,187 372,198 372,202 348,191"/>
          <polygon class="fx-core-led" points="472,187 448,198 448,202 472,191"/>

          <!-- Outer slowly rotating gear ring on top -->
          <ellipse class="fx-gear-ring" cx="410" cy="164" rx="46" ry="22" fill="none" stroke-width="1.8"/>

          <!-- Central inspection window showing fitted Linear Regression line -->
          <rect class="fx-core-window" x="366" y="144" width="88" height="40" rx="5" stroke-width="1.35"/>
          <g>
            <circle class="fx-dot" cx="378" cy="174" r="2"/>
            <circle class="fx-dot" cx="391" cy="169" r="2"/>
            <circle class="fx-dot" cx="404" cy="161" r="2"/>
            <circle class="fx-dot" cx="418" cy="159" r="2"/>
            <circle class="fx-dot" cx="432" cy="153" r="2"/>
            <circle class="fx-dot" cx="443" cy="150" r="2"/>
            <line class="fx-fit-line" pathLength="1" x1="374" y1="176" x2="446" y2="149" stroke-width="2" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Upper machined cap locking onto the core unit -->
        <g class="fx-core-cap">
          <polygon points="410,108 446,125 410,142 374,125" fill="var(--metal-top-hi)" stroke="var(--metal-dark)" stroke-width="0.9"/>
          <polygon points="374,125 410,142 410,148 374,131" fill="var(--metal-left)"/>
          <polygon points="446,125 410,142 410,148 446,131" fill="var(--metal-right)"/>
        </g>

        <!-- Compact Output Receiver Module on the right -->
        <g class="fx-out-unit">
          <polygon points="650,192 686,210 650,228 614,210" fill="var(--metal-top-hi)" stroke="var(--metal-dark)" stroke-width="0.9"/>
          <polygon points="614,210 650,228 650,244 614,226" fill="var(--metal-left)"/>
          <polygon points="686,210 650,228 650,244 686,226" fill="var(--metal-right)"/>
          <polyline class="fx-out-line" pathLength="1" points="628,214 640,210 650,212 662,202 672,199" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>

      <h1 class="fx-title">Customer Revenue Prediction</h1>
    </div>
  `;
}

export default function (component) {
  const { data, parentElement, setTriggerValue } = component;

  // Prevent re-initializing on stray reruns while active.
  if (parentElement.__fxActive) {
    return parentElement.__fxCleanup;
  }
  parentElement.__fxActive = true;

  const root = document.createElement("div");
  root.className = "fx-root";
  root.setAttribute("data-theme", data && data.theme === "light" ? "light" : "dark");
  root.innerHTML = buildFactoryMarkup();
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

  // Single-fire transition guard so Skip Intro and 3s timeout never conflict.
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
    delete parentElement.__fxActive;
    delete parentElement.__fxCleanup;
  };

  parentElement.__fxCleanup = cleanup;
  return cleanup;
}

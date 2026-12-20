/* Revenue Intelligence Factory — Interactive 3D WebGL Splash Screen
 * Streamlit components.v2 ES module.
 *
 * Uses Three.js (loaded dynamically from jsDelivr CDN with graceful timeout)
 * to procedurally construct a hybrid photorealistic-industrial + holographic
 * facility mirroring the Customer Revenue Prediction Linear Regression pipeline.
 * Automatically falls back to a lightweight animated SVG factory if WebGL is
 * unavailable, the CDN is unreachable, or prefers-reduced-motion is enabled.
 */

const THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js";
const TOTAL_TIMELINE_SEC = 19.6;

const STAGES = [
  { t: 0.0, code: "01 / 06", name: "Foundation Assembly" },
  { t: 2.5, code: "02 / 06", name: "Customer Data Intake" },
  { t: 4.5, code: "03 / 06", name: "Feature Processing Stations" },
  { t: 8.7, code: "04 / 06", name: "Data Pipeline Integration" },
  { t: 10.7, code: "05 / 06", name: "Linear Regression Engine" },
  { t: 13.1, code: "06 / 06", name: "Revenue Output Terminal" },
  { t: 15.6, code: "READY", name: "Factory-Wide Activation" },
];

const PALETTES = {
  dark: {
    fogColor: 0x161233,
    fogDensity: 0.0145,
    ambientColor: 0x8b7fd4,
    ambientInt: 0.85,
    hemiSky: 0x6f5fd6,
    hemiGround: 0x120f2b,
    hemiInt: 0.72,
    keyColor: 0xd8c8ff,
    keyInt: 1.55,
    fillColor: 0x5c7cfa,
    fillInt: 0.75,
    metal: 0x2a2748,
    metalLight: 0x45416e,
    metalDark: 0x17142e,
    floorBase: 0x14112b,
    gridMain: 0x6d56c9,
    gridSub: 0x2b2556,
    glass: 0x8b6fff,
    glassOpacity: 0.16,
    accent: 0xa78bfa,
    accentBright: 0xc4b5fd,
    core: 0x7c3aed,
    pipeGlow: 0xa78bfa,
    outputGlow: 0x38bdf8,
    particle: 0xe9d5ff,
    labelBg: "rgba(18, 14, 48, 0.82)",
    labelBorder: "rgba(167, 139, 250, 0.62)",
    labelTitle: "#f8fafc",
    labelSub: "#c4b5fd",
    conveyorA: "#1c1838",
    conveyorB: "#3b326d",
  },
  light: {
    fogColor: 0xeaf1f0,
    fogDensity: 0.0115,
    ambientColor: 0xffffff,
    ambientInt: 1.15,
    hemiSky: 0xffffff,
    hemiGround: 0xcad8d5,
    hemiInt: 0.95,
    keyColor: 0xffffff,
    keyInt: 1.35,
    fillColor: 0x99d5cb,
    fillInt: 0.65,
    metal: 0x7f9498,
    metalLight: 0xc8d6d4,
    metalDark: 0x42595d,
    floorBase: 0xeef4f3,
    gridMain: 0x0f766e,
    gridSub: 0xd0dfdc,
    glass: 0x0f766e,
    glassOpacity: 0.14,
    accent: 0x0f766e,
    accentBright: 0x115e59,
    core: 0x0f766e,
    pipeGlow: 0x0f766e,
    outputGlow: 0x0d9488,
    particle: 0x0f766e,
    labelBg: "rgba(255, 255, 255, 0.90)",
    labelBorder: "rgba(15, 118, 110, 0.48)",
    labelTitle: "#1E3438",
    labelSub: "#0F766E",
    conveyorA: "#dce7e5",
    conveyorB: "#9db8b3",
  },
};

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp01(x), 3);

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function getTier() {
  const w = window.innerWidth;
  if (w <= 768) return "mobile";
  if (w <= 1024) return "tablet";
  return "desktop";
}

function loadThreeWithTimeout(ms = 5500) {
  return Promise.race([
    import(THREE_CDN),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Three.js CDN timeout")), ms)
    ),
  ]);
}

function buildOverlayDOM(data) {
  const root = document.createElement("div");
  root.className = "rif-root";
  root.setAttribute("data-theme", data.theme || "dark");

  const themeIcon = data.theme === "light" ? data.sun_svg : data.moon_svg;

  root.innerHTML = `
    <div class="rif-canvas-wrap" data-role="canvas"></div>
    <div class="rif-vignette"></div>
    <div class="rif-scrim"></div>

    <div class="rif-topbar">
      <div class="rif-brand-mark">
        ${data.logo_svg}
        <span>Revenue Intelligence Factory</span>
      </div>
      <div class="rif-controls">
        <button type="button" class="rif-skip-btn" data-role="skip">Skip Intro</button>
        <button type="button" class="rif-icon-btn" data-role="theme" title="Toggle theme" aria-label="Toggle dark or light theme">
          ${themeIcon}
        </button>
      </div>
    </div>

    <div class="rif-loader" data-role="loader">
      <div class="rif-loader-ring"></div>
      <div class="rif-loader-label">Initializing Revenue Factory</div>
    </div>

    <div class="rif-stage-hud" data-role="hud">
      <div class="rif-stage-row">
        <span class="rif-stage-index" data-role="stage-code">01 / 06</span>
        <span class="rif-stage-name" data-role="stage-name">Foundation Assembly</span>
      </div>
      <div class="rif-progress-track">
        <div class="rif-progress-fill" data-role="progress"></div>
      </div>
    </div>

    <div class="rif-hero" data-role="hero">
      <span class="rif-hero-kicker">Revenue Intelligence Factory</span>
      <h1 class="rif-hero-title">Customer Revenue Prediction</h1>
      <p class="rif-hero-tagline">Where customer data becomes revenue intelligence.</p>
      <div class="rif-specs">
        <span class="rif-spec-pill">MODEL: ${String(data.model_name || "Linear Regression").toUpperCase()}</span>
        <span class="rif-spec-pill">INPUT PARAMETERS: ${String(data.n_features || 5).padStart(2, "0")}</span>
        <span class="rif-spec-pill"><span class="rif-status-dot"></span>SYSTEM: READY</span>
      </div>
      <button type="button" class="rif-enter-btn" data-role="enter">
        <span>Enter the Factory</span>
        ${data.arrow_svg}
      </button>
    </div>
  `;

  return {
    root,
    canvasWrap: root.querySelector('[data-role="canvas"]'),
    loader: root.querySelector('[data-role="loader"]'),
    stageCode: root.querySelector('[data-role="stage-code"]'),
    stageName: root.querySelector('[data-role="stage-name"]'),
    progress: root.querySelector('[data-role="progress"]'),
    skipBtn: root.querySelector('[data-role="skip"]'),
    themeBtn: root.querySelector('[data-role="theme"]'),
    enterBtn: root.querySelector('[data-role="enter"]'),
  };
}

function renderFallbackFactory(ui, theme) {
  const isLight = theme === "light";
  const strokeMain = isLight ? "#0F766E" : "#a78bfa";
  const strokeMuted = isLight ? "#9db8b3" : "#4b3f8a";
  const cardBg = isLight ? "#FFFFFF" : "rgba(22, 18, 54, 0.85)";
  const textMain = isLight ? "#1E3438" : "#f8fafc";
  const textSub = isLight ? "#0F766E" : "#c4b5fd";
  const gridCol = isLight ? "#dce7e5" : "rgba(167,139,250,0.12)";

  ui.canvasWrap.innerHTML = `
    <div class="rif-fallback">
      <svg viewBox="0 0 980 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Revenue Intelligence Factory Pipeline">
        <defs>
          <pattern id="rifGrid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="${gridCol}" stroke-width="1"/>
          </pattern>
        </defs>
        <rect x="20" y="20" width="940" height="380" rx="18" fill="url(#rifGrid)" stroke="${strokeMuted}" stroke-opacity="0.45"/>

        <!-- Pipelines -->
        <g fill="none" stroke="${strokeMain}" stroke-width="2" stroke-opacity="0.78">
          <path class="rif-flow-line" d="M 190 210 C 245 210, 235 66, 290 66"/>
          <path class="rif-flow-line" d="M 190 210 C 245 210, 235 138, 290 138"/>
          <path class="rif-flow-line" d="M 190 210 L 290 210"/>
          <path class="rif-flow-line" d="M 190 210 C 245 210, 235 282, 290 282"/>
          <path class="rif-flow-line" d="M 190 210 C 245 210, 235 354, 290 354"/>

          <path class="rif-flow-line" d="M 465 66 C 520 66, 515 210, 560 210"/>
          <path class="rif-flow-line" d="M 465 138 C 520 138, 515 210, 560 210"/>
          <path class="rif-flow-line" d="M 465 210 L 560 210"/>
          <path class="rif-flow-line" d="M 465 282 C 520 282, 515 210, 560 210"/>
          <path class="rif-flow-line" d="M 465 354 C 520 354, 515 210, 560 210"/>

          <path class="rif-flow-line" d="M 730 210 L 780 210" stroke-width="3"/>
        </g>

        <!-- Customer Data Intake -->
        <rect x="44" y="156" width="146" height="108" rx="12" fill="${cardBg}" stroke="${strokeMain}" stroke-width="1.6"/>
        <text x="117" y="198" text-anchor="middle" fill="${textSub}" font-size="9.5" font-weight="600" letter-spacing="1.4">STAGE 02</text>
        <text x="117" y="218" text-anchor="middle" fill="${textMain}" font-size="11.5" font-weight="700">DATA INTAKE</text>
        <text x="117" y="236" text-anchor="middle" fill="${textSub}" font-size="9">Online Retail II</text>

        <!-- Five Feature Stations -->
        ${[
          ["01", "TOTAL QUANTITY", 44],
          ["02", "AVERAGE PRICE", 116],
          ["03", "TRANSACTIONS", 188],
          ["04", "UNIQUE PRODUCTS", 260],
          ["05", "AVG QUANTITY", 332],
        ]
          .map(
            ([num, label, y]) => `
          <rect x="290" y="${y}" width="175" height="44" rx="8" fill="${cardBg}" stroke="${strokeMain}" stroke-width="1.3"/>
          <circle class="rif-pulse-node" cx="310" cy="${y + 22}" r="4.5" fill="${strokeMain}"/>
          <text x="325" y="${y + 18}" fill="${textSub}" font-size="8.5" font-weight="600" letter-spacing="1.2">STATION ${num}</text>
          <text x="325" y="${y + 33}" fill="${textMain}" font-size="10.5" font-weight="700">${label}</text>
        `
          )
          .join("")}

        <!-- Linear Regression Engine -->
        <rect x="560" y="138" width="170" height="144" rx="14" fill="${cardBg}" stroke="${strokeMain}" stroke-width="2"/>
        <circle class="rif-pulse-node" cx="645" cy="186" r="24" fill="none" stroke="${strokeMain}" stroke-width="1.5" stroke-dasharray="6 4"/>
        <line x1="622" y1="196" x2="668" y2="174" stroke="${strokeMain}" stroke-width="2"/>
        <text x="645" y="234" text-anchor="middle" fill="${textSub}" font-size="9.5" font-weight="600" letter-spacing="1.4">PREDICTION ENGINE</text>
        <text x="645" y="254" text-anchor="middle" fill="${textMain}" font-size="12" font-weight="700">LINEAR REGRESSION</text>

        <!-- Revenue Output Terminal -->
        <rect x="780" y="148" width="156" height="124" rx="12" fill="${cardBg}" stroke="${strokeMain}" stroke-width="1.6"/>
        <path class="rif-wave-draw" d="M 800 222 C 824 220, 834 196, 856 202 C 878 208, 892 174, 916 172" fill="none" stroke="${strokeMain}" stroke-width="2.6" stroke-linecap="round"/>
        <text x="858" y="246" text-anchor="middle" fill="${textMain}" font-size="10.5" font-weight="700">REVENUE OUTPUT</text>
        <text x="858" y="260" text-anchor="middle" fill="${textSub}" font-size="8.5" letter-spacing="1">ILLUSTRATIVE TREND</text>
      </svg>
    </div>
  `;
}

function drawPlacardTexture(THREE, title, subtitle, palette, width = 512, height = 148) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const draw = (pal) => {
    ctx.clearRect(0, 0, width, height);
    const r = 16;
    ctx.fillStyle = pal.labelBg;
    ctx.strokeStyle = pal.labelBorder;
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(r, 4);
    ctx.lineTo(width - r, 4);
    ctx.quadraticCurveTo(width - 4, 4, width - 4, r);
    ctx.lineTo(width - 4, height - r);
    ctx.quadraticCurveTo(width - 4, height - 4, width - r, height - 4);
    ctx.lineTo(r, height - 4);
    ctx.quadraticCurveTo(4, height - 4, 4, height - r);
    ctx.lineTo(4, r);
    ctx.quadraticCurveTo(4, 4, r, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Accent corner ticks
    ctx.strokeStyle = pal.labelSub;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(22, 18);
    ctx.lineTo(66, 18);
    ctx.moveTo(width - 66, height - 18);
    ctx.lineTo(width - 22, height - 18);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = pal.labelSub;
    ctx.font = "600 20px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillText(subtitle.toUpperCase(), width / 2, height * 0.36);

    ctx.fillStyle = pal.labelTitle;
    ctx.font = "700 32px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
    ctx.fillText(title.toUpperCase(), width / 2, height * 0.68);
  };

  draw(palette);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return {
    texture: tex,
    redraw(nextPal) {
      draw(nextPal);
      tex.needsUpdate = true;
    },
  };
}

function drawConveyorTexture(THREE, palette) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  const paint = (pal) => {
    ctx.fillStyle = pal.conveyorA;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = pal.conveyorB;
    for (let y = 0; y < 256; y += 32) {
      ctx.fillRect(0, y, 256, 12);
    }
    ctx.strokeStyle = pal.labelBorder;
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 0, 240, 256);
  };

  paint(palette);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3.5);
  return {
    texture: tex,
    redraw(nextPal) {
      paint(nextPal);
      tex.needsUpdate = true;
    },
  };
}

function drawWaveformGridTexture(THREE, palette) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  const paint = (pal) => {
    ctx.clearRect(0, 0, 512, 256);
    ctx.fillStyle = pal.labelBg;
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = pal.labelBorder;
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, 504, 248);

    ctx.strokeStyle = pal.labelBorder;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 1;
    for (let x = 48; x < 480; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 28);
      ctx.lineTo(x, 222);
      ctx.stroke();
    }
    for (let y = 40; y < 224; y += 36) {
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(484, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = pal.labelSub;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(28, 28);
    ctx.lineTo(28, 222);
    ctx.lineTo(484, 222);
    ctx.stroke();

    ctx.fillStyle = pal.labelSub;
    ctx.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.textAlign = "right";
    ctx.fillText("ILLUSTRATIVE REVENUE TREND", 478, 24);
  };

  paint(palette);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return {
    texture: tex,
    redraw(nextPal) {
      paint(nextPal);
      tex.needsUpdate = true;
    },
  };
}

function createThreeFactory(THREE, ui, initialTheme, callbacks) {
  const tier = getTier();
  const isMobile = tier === "mobile";
  const isTablet = tier === "tablet";
  const pixelRatio = isMobile ? Math.min(window.devicePixelRatio || 1, 1.25) : isTablet ? Math.min(window.devicePixelRatio || 1, 1.5) : Math.min(window.devicePixelRatio || 1, 2.0);
  const seg = isMobile ? 16 : 28;
  const particlesPerPipe = isMobile ? 4 : isTablet ? 7 : 10;

  let activeTheme = initialTheme === "light" ? "light" : "dark";
  let pal = PALETTES[activeTheme];
  let disposed = false;
  let elapsed = 0;
  let revealed = false;
  let lastFrame = performance.now();
  let rafId = null;

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(pal.fogColor, pal.fogDensity);

  const camera = new THREE.PerspectiveCamera(
    isMobile ? 58 : 48,
    window.innerWidth / Math.max(window.innerHeight, 1),
    0.1,
    140
  );
  camera.position.set(0, 3.1, 31.5);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isMobile,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = activeTheme === "light" ? 1.08 : 1.15;
  ui.canvasWrap.appendChild(renderer.domElement);

  // Lighting rig
  const ambientLight = new THREE.AmbientLight(pal.ambientColor, pal.ambientInt);
  scene.add(ambientLight);
  const hemiLight = new THREE.HemisphereLight(pal.hemiSky, pal.hemiGround, pal.hemiInt);
  scene.add(hemiLight);
  const keyLight = new THREE.DirectionalLight(pal.keyColor, pal.keyInt);
  keyLight.position.set(14, 24, 16);
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(pal.fillColor, pal.fillInt);
  fillLight.position.set(-16, 12, -18);
  scene.add(fillLight);

  const coreLight = new THREE.PointLight(pal.accent, 0, 26, 1.4);
  coreLight.position.set(0, 3.6, -11.5);
  scene.add(coreLight);

  const outputLight = new THREE.PointLight(pal.outputGlow, 0, 20, 1.4);
  outputLight.position.set(0, 4.2, -24.5);
  scene.add(outputLight);

  // Shared materials (theme-swappable in-place)
  const matMetal = new THREE.MeshStandardMaterial({ color: pal.metal, metalness: 0.72, roughness: 0.36 });
  const matMetalLight = new THREE.MeshStandardMaterial({ color: pal.metalLight, metalness: 0.64, roughness: 0.28 });
  const matMetalDark = new THREE.MeshStandardMaterial({ color: pal.metalDark, metalness: 0.78, roughness: 0.42 });
  const matFloor = new THREE.MeshStandardMaterial({ color: pal.floorBase, metalness: 0.55, roughness: 0.48, transparent: true, opacity: 0.88 });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: pal.glass,
    transparent: true,
    opacity: pal.glassOpacity,
    roughness: 0.12,
    metalness: 0.08,
    transmission: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const matAccent = new THREE.MeshStandardMaterial({
    color: pal.accent,
    emissive: pal.accent,
    emissiveIntensity: 0.2,
    metalness: 0.2,
    roughness: 0.2,
  });
  const matAccentBright = new THREE.MeshStandardMaterial({
    color: pal.accentBright,
    emissive: pal.accent,
    emissiveIntensity: 0.3,
    metalness: 0.1,
    roughness: 0.18,
  });
  const matCoreGlow = new THREE.MeshStandardMaterial({
    color: pal.core,
    emissive: pal.core,
    emissiveIntensity: 0.35,
    metalness: 0.3,
    roughness: 0.22,
  });
  const matOutputGlow = new THREE.MeshStandardMaterial({
    color: pal.outputGlow,
    emissive: pal.outputGlow,
    emissiveIntensity: 0.45,
    metalness: 0.2,
    roughness: 0.2,
  });
  const matWire = new THREE.MeshBasicMaterial({
    color: pal.accent,
    wireframe: true,
    transparent: true,
    opacity: 0.42,
  });
  const matParticle = new THREE.MeshBasicMaterial({ color: pal.particle });

  const conveyorTex = drawConveyorTexture(THREE, pal);
  const matConveyor = new THREE.MeshStandardMaterial({
    map: conveyorTex.texture,
    roughness: 0.55,
    metalness: 0.35,
  });

  const placards = [];
  function makePlacard(title, subtitle, w = 4.3, h = 1.24) {
    const tex = drawPlacardTexture(THREE, title, subtitle, pal);
    placards.push(tex);
    const mat = new THREE.MeshBasicMaterial({ map: tex.texture, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    return mesh;
  }

  // Track assemblies for progressive vertical build animation
  function registerBuildItem(obj, tStart, tEnd, dropDist = 2.6, scaleIn = false) {
    const basePos = obj.position.clone();
    const baseScale = obj.scale.clone();
    return { obj, basePos, baseScale, tStart, tEnd, dropDist, scaleIn };
  }

  const buildItems = [];

  // ------------------------------------------------------------------
  // STAGE 01 — FOUNDATION & INDUSTRIAL HALL
  // ------------------------------------------------------------------
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(58, 76), matFloor);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -0.02, -3);
  scene.add(floor);

  let gridHelper = new THREE.GridHelper(64, 48, pal.gridMain, pal.gridSub);
  gridHelper.position.set(0, 0.01, -3);
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0;
  scene.add(gridHelper);

  // Illuminated floor runway strips
  const runwayStrips = [];
  [-3.8, 3.8].forEach((rx) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 52), matAccent);
    strip.position.set(rx, 0.02, -3);
    scene.add(strip);
    runwayStrips.push(strip);
  });

  // Steel gantry portal arches framing the industrial hall
  const archZs = [22, 14, 6, -2, -10, -18, -26];
  const archMats = [];
  archZs.forEach((az, i) => {
    const arch = new THREE.Group();
    arch.position.set(0, 0, az);

    [-13.2, 13.2].forEach((px) => {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.85, 1.7), matMetalDark);
      plinth.position.set(px, 0.425, 0);
      arch.add(plinth);

      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.82, 10.6, 0.92), matMetal);
      pillar.position.set(px, 5.7, 0);
      arch.add(pillar);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 9.8, 0.14), matAccent);
      trim.position.set(px > 0 ? px - 0.48 : px + 0.48, 5.5, 0.42);
      arch.add(trim);
    });

    // Overhead beam + angled shoulders
    const beam = new THREE.Mesh(new THREE.BoxGeometry(27.2, 0.72, 0.85), matMetal);
    beam.position.set(0, 11.1, 0);
    arch.add(beam);

    const lowerTrim = new THREE.Mesh(new THREE.BoxGeometry(24.0, 0.09, 0.16), matAccentBright);
    lowerTrim.position.set(0, 10.7, 0);
    arch.add(lowerTrim);

    // Subtle glass roof rib
    const roofGlass = new THREE.Mesh(new THREE.BoxGeometry(25.2, 0.08, 3.2), matGlass);
    roofGlass.position.set(0, 11.55, 0);
    arch.add(roofGlass);

    scene.add(arch);
    buildItems.push(registerBuildItem(arch, 0.35 + i * 0.16, 1.85 + i * 0.16, 5.0, false));
    archMats.push(arch);
  });

  // Subtle ambient dust motes
  const dustCount = isMobile ? 60 : isTablet ? 110 : 180;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 28;
    dustPos[i * 3 + 1] = 0.6 + Math.random() * 10;
    dustPos[i * 3 + 2] = -28 + Math.random() * 54;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({ color: pal.accentBright, size: 0.09, transparent: true, opacity: 0.45 });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  // ------------------------------------------------------------------
  // STAGE 02 — CUSTOMER DATA INTAKE (z = +18)
  // ------------------------------------------------------------------
  const intakeGroup = new THREE.Group();
  intakeGroup.position.set(0, 0, 18);

  const intakeBase = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.45, 5.4), matMetalDark);
  intakeBase.position.set(0, 0.225, 0);
  intakeGroup.add(intakeBase);

  const intakeSiloBars = [];
  [-4.2, -2.5, 2.5, 4.2].forEach((sx, idx) => {
    const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.72, 0.35, seg), matMetalLight);
    capBot.position.set(sx, 0.6, 0);
    intakeGroup.add(capBot);

    const glassCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 3.6, seg, 1, true), matGlass);
    glassCyl.position.set(sx, 2.55, 0);
    intakeGroup.add(glassCyl);

    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.64, 0.32, seg), matMetalLight);
    capTop.position.set(sx, 4.5, 0);
    intakeGroup.add(capTop);

    const innerBar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.8, 12), matAccent);
    innerBar.position.set(sx, 2.1, 0);
    intakeGroup.add(innerBar);
    intakeSiloBars.push({ mesh: innerBar, phase: idx * 1.1 });
  });

  // Dual intake conveyors into distribution deck
  [-0.95, 0.95].forEach((cx) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.5, 5.2), matMetal);
    frame.position.set(cx, 0.7, -0.4);
    intakeGroup.add(frame);

    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 5.0), matConveyor);
    belt.position.set(cx, 0.98, -0.4);
    intakeGroup.add(belt);
  });

  // Moving data packet cubes on conveyors
  const intakePackets = [];
  for (let i = 0; i < 6; i++) {
    const pkt = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.38), matAccentBright);
    pkt.position.set(i % 2 === 0 ? -0.95 : 0.95, 1.14, 1.8 - (i * 0.9));
    intakeGroup.add(pkt);
    intakePackets.push(pkt);
  }

  // Overhead intake portal arch
  const portalBeam = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.48, 0.8), matMetalLight);
  portalBeam.position.set(0, 5.1, 0);
  intakeGroup.add(portalBeam);

  const intakeLabel = makePlacard("CUSTOMER DATA INTAKE", "ONLINE RETAIL II DATASET", 4.9, 1.38);
  intakeLabel.position.set(0, 6.25, 0.25);
  intakeGroup.add(intakeLabel);

  scene.add(intakeGroup);
  buildItems.push(registerBuildItem(intakeGroup, 2.4, 4.3, 3.6, false));

  // ------------------------------------------------------------------
  // STAGE 03 — FIVE DISTINCT FEATURE PROCESSING STATIONS
  // ------------------------------------------------------------------
  const stationLabels = [];

  function makeStationPedestal(parent, w = 3.9, d = 3.5) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.42, d), matMetalDark);
    base.position.set(0, 0.21, 0);
    parent.add(base);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.07, d + 0.08), matAccent);
    rim.position.set(0, 0.44, 0);
    parent.add(rim);
  }

  // Station 01: TOTAL QUANTITY (Stacked unit blocks + robotic assembly arm)
  const st1 = new THREE.Group();
  st1.position.set(-8.0, 0, 9.0);
  st1.rotation.y = 0.28;
  makeStationPedestal(st1);
  const stackPositions = [
    [-0.7, 0.8, -0.4], [0.0, 0.8, -0.4], [0.7, 0.8, -0.4],
    [-0.7, 1.45, -0.4], [0.0, 1.45, -0.4], [0.7, 1.45, -0.4],
    [-0.35, 2.1, -0.4], [0.35, 2.1, -0.4], [0.0, 2.75, -0.4],
  ];
  stackPositions.forEach(([x, y, z], i) => {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.56), i % 3 === 0 ? matAccent : matMetalLight);
    box.position.set(x, y, z);
    st1.add(box);
  });
  const st1Enclosure = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.0, 1.6), matGlass);
  st1Enclosure.position.set(0, 1.95, -0.4);
  st1.add(st1Enclosure);
  const st1ArmPivot = new THREE.Group();
  st1ArmPivot.position.set(-1.35, 0.55, 0.85);
  const st1Mast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.8, 12), matMetal);
  st1Mast.position.set(0, 0.9, 0);
  st1ArmPivot.add(st1Mast);
  const st1Forearm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 0.18), matMetalLight);
  st1Forearm.position.set(0.65, 1.75, 0);
  st1ArmPivot.add(st1Forearm);
  const st1Tip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), matAccentBright);
  st1Tip.position.set(1.38, 1.75, 0);
  st1ArmPivot.add(st1Tip);
  st1.add(st1ArmPivot);
  const lbl1 = makePlacard("TOTAL QUANTITY", "STATION 01");
  lbl1.position.set(0, 4.45, 0);
  lbl1.rotation.y = 0.2;
  st1.add(lbl1);
  stationLabels.push(lbl1);
  scene.add(st1);
  buildItems.push(registerBuildItem(st1, 4.4, 6.0, 3.0, false));

  // Station 02: AVERAGE PRICE (Glass calibration column + holographic radial gauge)
  const st2 = new THREE.Group();
  st2.position.set(8.0, 0, 9.0);
  st2.rotation.y = -0.28;
  makeStationPedestal(st2);
  const st2Col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 3.1, seg), matMetal);
  st2Col.position.set(0, 1.95, -0.3);
  st2.add(st2Col);
  const st2GaugeRing = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.08, 12, 36), matAccentBright);
  st2GaugeRing.position.set(0, 2.45, 0.6);
  st2.add(st2GaugeRing);
  const st2GaugeBacking = new THREE.Mesh(new THREE.CircleGeometry(1.16, 32), matGlass);
  st2GaugeBacking.position.set(0, 2.45, 0.56);
  st2.add(st2GaugeBacking);
  const st2NeedlePivot = new THREE.Group();
  st2NeedlePivot.position.set(0, 2.45, 0.66);
  const st2Needle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 0.05), matAccentBright);
  st2Needle.position.set(0, 0.42, 0);
  st2NeedlePivot.add(st2Needle);
  st2.add(st2NeedlePivot);
  const st2Tray = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.72, 0.16, seg), matMetalLight);
  st2Tray.position.set(0, 0.85, 0.55);
  st2.add(st2Tray);
  const lbl2 = makePlacard("AVERAGE PRICE", "STATION 02");
  lbl2.position.set(0, 4.45, 0);
  lbl2.rotation.y = -0.2;
  st2.add(lbl2);
  stationLabels.push(lbl2);
  scene.add(st2);
  buildItems.push(registerBuildItem(st2, 5.1, 6.7, 3.0, false));

  // Station 03: NUMBER OF TRANSACTIONS (Rotating counter drum + optical scan gate)
  const st3 = new THREE.Group();
  st3.position.set(-9.0, 0, 1.5);
  st3.rotation.y = 0.42;
  makeStationPedestal(st3);
  const st3Drum = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 2.2, seg), matMetalLight);
  st3Drum.rotation.z = Math.PI / 2;
  st3Drum.position.set(0, 2.1, -0.1);
  st3.add(st3Drum);
  [-0.75, 0, 0.75].forEach((rx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.045, 10, 28), matAccentBright);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(rx, 0, 0);
    st3Drum.add(ring);
  });
  [-1.32, 1.32].forEach((px) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.6, 0.55), matMetal);
    post.position.set(px, 1.7, -0.1);
    st3.add(post);
  });
  const st3Scanner = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 0.68), matAccent);
  st3Scanner.position.set(0, 3.25, 0.4);
  st3.add(st3Scanner);
  const lbl3 = makePlacard("NUMBER OF TRANSACTIONS", "STATION 03", 4.9, 1.24);
  lbl3.position.set(0, 4.45, 0);
  lbl3.rotation.y = 0.25;
  st3.add(lbl3);
  stationLabels.push(lbl3);
  scene.add(st3);
  buildItems.push(registerBuildItem(st3, 5.8, 7.4, 3.0, false));

  // Station 04: NUMBER OF PRODUCTS (Tiered sorting carousel with distinct SKUs)
  const st4 = new THREE.Group();
  st4.position.set(9.0, 0, 1.5);
  st4.rotation.y = -0.42;
  makeStationPedestal(st4);
  const st4Carousel = new THREE.Group();
  st4Carousel.position.set(0, 1.2, 0);
  const st4Disc = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.55, 0.28, seg), matMetalLight);
  st4Carousel.add(st4Disc);
  const skuGeos = [
    new THREE.BoxGeometry(0.42, 0.42, 0.42),
    new THREE.OctahedronGeometry(0.28),
    new THREE.CylinderGeometry(0.22, 0.22, 0.48, 10),
    new THREE.BoxGeometry(0.34, 0.54, 0.34),
    new THREE.CylinderGeometry(0.18, 0.28, 0.46, 6),
    new THREE.DodecahedronGeometry(0.25),
  ];
  skuGeos.forEach((geo, idx) => {
    const angle = (idx / skuGeos.length) * Math.PI * 2;
    const item = new THREE.Mesh(geo, idx % 2 === 0 ? matAccent : matMetal);
    item.position.set(Math.cos(angle) * 0.92, 0.42, Math.sin(angle) * 0.92);
    st4Carousel.add(item);
  });
  st4.add(st4Carousel);
  const st4Dome = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 2.2, seg, 1, true), matGlass);
  st4Dome.position.set(0, 2.25, 0);
  st4.add(st4Dome);
  const st4Spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.9, 12), matAccentBright);
  st4Spindle.position.set(0, 2.0, 0);
  st4.add(st4Spindle);
  const lbl4 = makePlacard("NUMBER OF PRODUCTS", "STATION 04", 4.6, 1.24);
  lbl4.position.set(0, 4.45, 0);
  lbl4.rotation.y = -0.25;
  st4.add(lbl4);
  stationLabels.push(lbl4);
  scene.add(st4);
  buildItems.push(registerBuildItem(st4, 6.5, 8.1, 3.0, false));

  // Station 05: AVERAGE QUANTITY (Open volumetric bridge gantry spanning the aisle!)
  const st5 = new THREE.Group();
  st5.position.set(0, 0, -1.5);
  const st5Levels = [];
  [-5.1, 5.1].forEach((px, idx) => {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.45, 2.0), matMetalDark);
    base.position.set(px, 0.225, 0);
    st5.add(base);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 4.4, seg, 1, true), matGlass);
    tube.position.set(px, 2.65, 0);
    st5.add(tube);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 3.2, 16), matAccent);
    col.position.set(px, 2.05, 0);
    st5.add(col);
    st5Levels.push({ mesh: col, phase: idx * Math.PI });
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.45, 1.45), matMetalLight);
    cap.position.set(px, 5.0, 0);
    st5.add(cap);
  });
  const st5Cross = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.48, 0.9), matMetal);
  st5Cross.position.set(0, 5.2, 0);
  st5.add(st5Cross);
  const st5Balance = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.14, 0.24), matAccentBright);
  st5Balance.position.set(0, 5.65, 0);
  st5.add(st5Balance);
  const lbl5 = makePlacard("AVERAGE QUANTITY", "STATION 05", 4.3, 1.24);
  lbl5.position.set(0, 6.75, 0.2);
  st5.add(lbl5);
  stationLabels.push(lbl5);
  scene.add(st5);
  buildItems.push(registerBuildItem(st5, 7.2, 9.0, 4.2, false));

  // ------------------------------------------------------------------
  // STAGE 04 — TRANSPARENT DATA PIPELINES + PARTICLES
  // ------------------------------------------------------------------
  const pipelineCurves = [];
  const pipelineMeshes = [];
  const particleItems = [];

  function addPipeline(points, isOutput = false, tStart = 8.7, tEnd = 11.2) {
    const curve = new THREE.CatmullRomCurve3(points);
    const radius = isOutput ? 0.26 : 0.14;
    const tubularSegments = isMobile ? 28 : 48;
    const outerGeo = new THREE.TubeGeometry(curve, tubularSegments, radius, 10, false);
    const totalCount = outerGeo.index ? outerGeo.index.count : outerGeo.attributes.position.count;
    outerGeo.setDrawRange(0, 0);
    const outerMesh = new THREE.Mesh(outerGeo, matGlass);
    scene.add(outerMesh);

    const coreGeo = new THREE.TubeGeometry(curve, tubularSegments, radius * 0.34, 8, false);
    coreGeo.setDrawRange(0, 0);
    const coreMesh = new THREE.Mesh(coreGeo, isOutput ? matOutputGlow : matAccent);
    scene.add(coreMesh);

    pipelineCurves.push(curve);
    pipelineMeshes.push({ outerGeo, coreGeo, totalCount, tStart, tEnd });

    const pGeo = new THREE.SphereGeometry(isOutput ? 0.16 : 0.105, 8, 8);
    const count = isOutput ? particlesPerPipe + 2 : particlesPerPipe;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(pGeo, isOutput ? matOutputGlow : matParticle);
      m.visible = false;
      scene.add(m);
      particleItems.push({
        mesh: m,
        curve,
        offset: i / count,
        speed: isOutput ? 0.34 : 0.26 + (i % 3) * 0.03,
        activateAt: tEnd - 0.5,
      });
    }
  }

  // Feed from Intake to S1..S5
  addPipeline([new THREE.Vector3(-1.4, 1.0, 15.6), new THREE.Vector3(-4.8, 0.9, 13.0), new THREE.Vector3(-7.0, 1.0, 9.8)], false, 8.3, 9.6);
  addPipeline([new THREE.Vector3(1.4, 1.0, 15.6), new THREE.Vector3(4.8, 0.9, 13.0), new THREE.Vector3(7.0, 1.0, 9.8)], false, 8.3, 9.6);
  addPipeline([new THREE.Vector3(-1.0, 0.95, 15.5), new THREE.Vector3(-4.6, 0.55, 8.8), new THREE.Vector3(-7.9, 0.9, 2.4)], false, 8.5, 9.9);
  addPipeline([new THREE.Vector3(1.0, 0.95, 15.5), new THREE.Vector3(4.6, 0.55, 8.8), new THREE.Vector3(7.9, 0.9, 2.4)], false, 8.5, 9.9);
  addPipeline([new THREE.Vector3(0, 0.85, 15.4), new THREE.Vector3(0, 0.35, 6.5), new THREE.Vector3(-4.8, 0.5, -1.3)], false, 8.6, 10.0);

  // Main 5 feature conduits -> Linear Regression Engine intake ports at z = -11.5
  addPipeline([new THREE.Vector3(-6.8, 1.2, 7.6), new THREE.Vector3(-5.8, 1.3, 0.2), new THREE.Vector3(-4.2, 2.0, -6.5), new THREE.Vector3(-2.6, 2.2, -9.8)], false, 8.8, 11.1);
  addPipeline([new THREE.Vector3(6.8, 1.2, 7.6), new THREE.Vector3(5.8, 1.3, 0.2), new THREE.Vector3(4.2, 2.0, -6.5), new THREE.Vector3(2.6, 2.2, -9.8)], false, 8.95, 11.2);
  addPipeline([new THREE.Vector3(-7.4, 1.4, 0.4), new THREE.Vector3(-5.4, 1.9, -5.2), new THREE.Vector3(-2.4, 2.8, -9.6)], false, 9.1, 11.3);
  addPipeline([new THREE.Vector3(7.4, 1.4, 0.4), new THREE.Vector3(5.4, 1.9, -5.2), new THREE.Vector3(2.4, 2.8, -9.6)], false, 9.25, 11.4);
  addPipeline([new THREE.Vector3(0, 5.2, -1.9), new THREE.Vector3(0, 4.9, -5.8), new THREE.Vector3(0, 4.0, -9.2)], false, 9.4, 11.5);

  // Single primary output conduit -> Revenue Output Terminal
  addPipeline([new THREE.Vector3(0, 2.35, -14.3), new THREE.Vector3(0, 2.1, -18.5), new THREE.Vector3(0, 1.95, -22.2)], true, 12.6, 14.3);

  // ------------------------------------------------------------------
  // STAGE 05 — CENTRAL LINEAR REGRESSION ENGINE (z = -11.5)
  // ------------------------------------------------------------------
  const engine = new THREE.Group();
  engine.position.set(0, 0, -11.5);

  const engBase = new THREE.Mesh(new THREE.CylinderGeometry(3.85, 4.35, 0.9, 8), matMetalDark);
  engBase.position.set(0, 0.45, 0);
  engine.add(engBase);

  const engRingBase = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.11, 12, 8), matAccentBright);
  engRingBase.rotation.x = Math.PI / 2;
  engRingBase.position.set(0, 0.94, 0);
  engine.add(engRingBase);

  // 4 structural curved/angled ribs enclosing transparent core
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.4, 0.56), matMetal);
    rib.position.set(Math.cos(angle) * 2.88, 3.6, Math.sin(angle) * 2.88);
    rib.rotation.y = -angle;
    engine.add(rib);
  }

  // Transparent central computational chamber
  const engChamber = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.65, 5.0, seg, 1, true), matGlass);
  engChamber.position.set(0, 3.55, 0);
  engine.add(engChamber);

  const engCap = new THREE.Mesh(new THREE.CylinderGeometry(3.45, 3.15, 0.85, 8), matMetalLight);
  engCap.position.set(0, 6.45, 0);
  engine.add(engCap);

  const engCapRing = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.08, 12, 36), matAccentBright);
  engCapRing.rotation.x = Math.PI / 2;
  engCapRing.position.set(0, 6.9, 0);
  engine.add(engCapRing);

  // Five intake manifold collars representing the 5 input features
  [
    [-2.5, 2.2, 1.65],
    [2.5, 2.2, 1.65],
    [-2.35, 2.8, 1.85],
    [2.35, 2.8, 1.85],
    [0, 4.0, 2.3],
  ].forEach(([mx, my, mz]) => {
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.065, 10, 20), matAccentBright);
    collar.position.set(mx, my, mz);
    collar.lookAt(mx * 1.4, my, mz * 1.6);
    engine.add(collar);
  });

  // Output collar
  const outCollar = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 12, 24), matOutputGlow);
  outCollar.position.set(0, 2.35, -2.75);
  engine.add(outCollar);

  // Inside Chamber: Linear Regression Hyperplane + Fitted Points + Gimbal Rings (NOT a neural network!)
  const engCore = new THREE.Group();
  engCore.position.set(0, 3.55, 0);

  const planeMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 2.4, 8, 6), matWire);
  planeMesh.rotation.set(-0.62, 0.35, 0.24);
  engCore.add(planeMesh);

  const solidPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.1, 2.4),
    new THREE.MeshBasicMaterial({ color: pal.core, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
  );
  solidPlane.rotation.copy(planeMesh.rotation);
  engCore.add(solidPlane);

  // Regression fit beam axis
  const axisBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 4.4, 12), matCoreGlow);
  engCore.add(axisBeam);

  // Data scatter dots around the regression plane
  const dotGeo = new THREE.SphereGeometry(0.09, 8, 8);
  const scatterOffsets = [
    [-1.1, 0.65, 0.45], [-0.5, 0.25, -0.35], [0.2, -0.1, 0.55],
    [0.85, -0.42, -0.25], [1.15, -0.55, 0.38], [-0.8, 0.35, -0.5],
    [0.45, 0.12, -0.48], [-0.15, -0.22, 0.15],
  ];
  scatterOffsets.forEach(([dx, dy, dz]) => {
    const dot = new THREE.Mesh(dotGeo, matAccentBright);
    dot.position.set(dx, dy, dz);
    engCore.add(dot);
  });

  const gimbalOuter = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.055, 10, 48), matAccent);
  engCore.add(gimbalOuter);
  const gimbalInner = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.045, 10, 42), matAccentBright);
  gimbalInner.rotation.x = Math.PI / 3;
  engCore.add(gimbalInner);

  engine.add(engCore);

  const engLabel = makePlacard("LINEAR REGRESSION", "PREDICTION ENGINE", 4.9, 1.38);
  engLabel.position.set(0, 8.05, 0.4);
  engine.add(engLabel);

  scene.add(engine);
  buildItems.push(registerBuildItem(engine, 10.6, 13.0, 5.2, false));

  // ------------------------------------------------------------------
  // STAGE 06 — REVENUE OUTPUT TERMINAL (z = -24.5)
  // ------------------------------------------------------------------
  const terminal = new THREE.Group();
  terminal.position.set(0, 0, -24.5);

  const dais = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.72, 4.8), matMetalDark);
  dais.position.set(0, 0.36, 0);
  terminal.add(dais);
  const daisTrim = new THREE.Mesh(new THREE.BoxGeometry(11.95, 0.09, 4.95), matOutputGlow);
  daisTrim.position.set(0, 0.76, 0);
  terminal.add(daisTrim);

  const desk = new THREE.Mesh(new THREE.BoxGeometry(8.4, 1.25, 1.35), matMetal);
  desk.position.set(0, 1.38, 1.15);
  terminal.add(desk);

  const waveTex = drawWaveformGridTexture(THREE, pal);
  const waveMat = new THREE.MeshBasicMaterial({ map: waveTex.texture, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
  const waveScreen = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 5.1), waveMat);
  waveScreen.position.set(0, 4.75, -0.4);
  terminal.add(waveScreen);

  // Self-drawing 3D revenue waveform tube
  const wavePts = [];
  const waveHeights = [-1.45, -1.25, -0.82, -0.96, -0.35, 0.12, -0.1, 0.55, 0.92, 1.28, 1.62];
  waveHeights.forEach((hy, idx) => {
    const x = -4.5 + (idx / (waveHeights.length - 1)) * 9.0;
    wavePts.push(new THREE.Vector3(x, 4.72 + hy, -0.22));
  });
  const waveCurve = new THREE.CatmullRomCurve3(wavePts);
  const waveTubeGeo = new THREE.TubeGeometry(waveCurve, isMobile ? 48 : 84, 0.095, 10, false);
  const waveTotalCount = waveTubeGeo.index ? waveTubeGeo.index.count : waveTubeGeo.attributes.position.count;
  waveTubeGeo.setDrawRange(0, 0);
  const waveTube = new THREE.Mesh(waveTubeGeo, matOutputGlow);
  terminal.add(waveTube);

  const waveNodes = wavePts.map((pt) => {
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), matOutputGlow);
    n.position.copy(pt);
    n.scale.set(0.001, 0.001, 0.001);
    terminal.add(n);
    return n;
  });

  const termLabel = makePlacard("CUSTOMER REVENUE PREDICTION", "REVENUE INTELLIGENCE", 5.8, 1.38);
  termLabel.position.set(0, 8.25, -0.2);
  terminal.add(termLabel);

  scene.add(terminal);
  buildItems.push(registerBuildItem(terminal, 13.0, 15.0, 4.0, false));

  // ------------------------------------------------------------------
  // CINEMATIC CAMERA SPLINE (Ground-level walkthrough -> hero reveal)
  // ------------------------------------------------------------------
  const camPosCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 3.0, 31.5),    // 0.0: Entrance facing empty site
    new THREE.Vector3(0.0, 3.2, 23.0),    // Intake approach
    new THREE.Vector3(-4.2, 3.0, 13.5),   // Glance S1 Total Quantity
    new THREE.Vector3(4.0, 2.9, 6.2),     // Sweep past S2/S4
    new THREE.Vector3(0.0, 2.75, -0.8),   // Glide under S5 Average Quantity arch
    new THREE.Vector3(5.6, 3.55, -5.8),   // Hero angle approaching Linear Regression Engine
    new THREE.Vector3(-4.2, 4.0, -17.0),  // Follow output conduit toward Revenue Terminal
    new THREE.Vector3(0.0, 4.6, -15.8),   // Frame waveform reveal
    new THREE.Vector3(8.8, 7.1, 12.2),    // Pull back to full operational factory hero shot
  ]);

  const camLookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 2.2, 10.0),
    new THREE.Vector3(0.0, 3.2, 14.0),
    new THREE.Vector3(-5.0, 2.4, 5.5),
    new THREE.Vector3(4.2, 2.4, -1.5),
    new THREE.Vector3(0.0, 3.1, -11.5),
    new THREE.Vector3(0.0, 3.6, -11.5),
    new THREE.Vector3(0.0, 4.2, -24.5),
    new THREE.Vector3(0.0, 4.6, -24.5),
    new THREE.Vector3(0.0, 2.5, -10.0),
  ]);

  const heroPos = new THREE.Vector3(8.8, 7.1, 12.2);
  const heroLook = new THREE.Vector3(0.0, 2.5, -10.0);
  const tmpPos = new THREE.Vector3();
  const tmpLook = new THREE.Vector3();

  // Stage label helper
  let lastStageIdx = -1;
  function updateHud(t) {
    let idx = 0;
    for (let i = STAGES.length - 1; i >= 0; i--) {
      if (t >= STAGES[i].t) {
        idx = i;
        break;
      }
    }
    if (idx !== lastStageIdx) {
      lastStageIdx = idx;
      ui.stageCode.textContent = STAGES[idx].code;
      ui.stageName.textContent = STAGES[idx].name;
    }
    ui.progress.style.width = `${(clamp01(t / TOTAL_TIMELINE_SEC) * 100).toFixed(1)}%`;
  }

  function applyTheme(nextTheme) {
    activeTheme = nextTheme === "light" ? "light" : "dark";
    pal = PALETTES[activeTheme];
    scene.fog.color.setHex(pal.fogColor);
    scene.fog.density = pal.fogDensity;
    renderer.toneMappingExposure = activeTheme === "light" ? 1.08 : 1.15;

    ambientLight.color.setHex(pal.ambientColor);
    ambientLight.intensity = pal.ambientInt;
    hemiLight.color.setHex(pal.hemiSky);
    hemiLight.groundColor.setHex(pal.hemiGround);
    hemiLight.intensity = pal.hemiInt;
    keyLight.color.setHex(pal.keyColor);
    keyLight.intensity = pal.keyInt;
    fillLight.color.setHex(pal.fillColor);
    fillLight.intensity = pal.fillInt;
    coreLight.color.setHex(pal.accent);
    outputLight.color.setHex(pal.outputGlow);

    matMetal.color.setHex(pal.metal);
    matMetalLight.color.setHex(pal.metalLight);
    matMetalDark.color.setHex(pal.metalDark);
    matFloor.color.setHex(pal.floorBase);
    matGlass.color.setHex(pal.glass);
    matGlass.opacity = pal.glassOpacity;
    matAccent.color.setHex(pal.accent);
    matAccent.emissive.setHex(pal.accent);
    matAccentBright.color.setHex(pal.accentBright);
    matAccentBright.emissive.setHex(pal.accent);
    matCoreGlow.color.setHex(pal.core);
    matCoreGlow.emissive.setHex(pal.core);
    matOutputGlow.color.setHex(pal.outputGlow);
    matOutputGlow.emissive.setHex(pal.outputGlow);
    matWire.color.setHex(pal.accent);
    solidPlane.material.color.setHex(pal.core);
    matParticle.color.setHex(pal.particle);
    dustMat.color.setHex(pal.accentBright);

    // Rebuild GridHelper with new colors
    const prevOpacity = gridHelper.material.opacity;
    scene.remove(gridHelper);
    gridHelper.geometry.dispose();
    gridHelper.material.dispose();
    gridHelper = new THREE.GridHelper(64, 48, pal.gridMain, pal.gridSub);
    gridHelper.position.set(0, 0.01, -3);
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = prevOpacity;
    scene.add(gridHelper);

    conveyorTex.redraw(pal);
    waveTex.redraw(pal);
    placards.forEach((p) => p.redraw(pal));
  }

  function revealNow() {
    if (revealed) return;
    revealed = true;
    ui.root.classList.add("is-revealed");
    callbacks.onReveal?.();
  }

  function skipToHero() {
    elapsed = TOTAL_TIMELINE_SEC;
    updateHud(elapsed);
    revealNow();
  }

  function updateScene(t, dt) {
    // Stage 01: Floor grid fade-in
    gridHelper.material.opacity = easeOutCubic(smoothstep(0.0, 1.9, t)) * 0.72;

    // Progressive vertical construction of hall & stations
    for (let i = 0; i < buildItems.length; i++) {
      const it = buildItems[i];
      const p = easeOutCubic(smoothstep(it.tStart, it.tEnd, t));
      it.obj.visible = p > 0.001;
      it.obj.position.y = it.basePos.y - (1 - p) * it.dropDist;
    }

    // Label opacities fade in right as each section finishes constructing
    intakeLabel.material.opacity = smoothstep(3.5, 4.4, t);
    lbl1.material.opacity = smoothstep(5.4, 6.2, t);
    lbl2.material.opacity = smoothstep(6.1, 6.9, t);
    lbl3.material.opacity = smoothstep(6.8, 7.6, t);
    lbl4.material.opacity = smoothstep(7.5, 8.3, t);
    lbl5.material.opacity = smoothstep(8.2, 9.1, t);
    engLabel.material.opacity = smoothstep(12.2, 13.2, t);
    termLabel.material.opacity = smoothstep(14.3, 15.2, t);

    // Pipelines progressive draw
    for (let i = 0; i < pipelineMeshes.length; i++) {
      const pm = pipelineMeshes[i];
      const p = easeOutCubic(smoothstep(pm.tStart, pm.tEnd, t));
      const draw = Math.floor(pm.totalCount * p);
      pm.outerGeo.setDrawRange(0, draw);
      pm.coreGeo.setDrawRange(0, draw);
    }

    // Revenue waveform screen & self-drawing curve
    const screenIn = smoothstep(13.8, 14.8, t);
    waveMat.opacity = screenIn * 0.94;
    const waveProg = easeOutCubic(smoothstep(14.4, 16.8, t));
    waveTubeGeo.setDrawRange(0, Math.floor(waveTotalCount * waveProg));
    waveNodes.forEach((n, idx) => {
      const threshold = idx / (waveNodes.length - 1);
      const np = easeOutCubic(smoothstep(threshold - 0.08, threshold + 0.06, waveProg));
      const pulse = np >= 1 ? 1 + Math.sin(t * 2.8 + idx) * 0.12 : np;
      n.scale.setScalar(Math.max(0.001, pulse));
    });

    // Factory-wide activation light sweep
    const act = smoothstep(15.4, 17.6, t);
    matAccent.emissiveIntensity = 0.22 + act * 0.65;
    matAccentBright.emissiveIntensity = 0.35 + act * 0.85;
    matCoreGlow.emissiveIntensity = 0.4 + act * 0.95;
    matOutputGlow.emissiveIntensity = 0.45 + act * 0.95;
    coreLight.intensity = act * (activeTheme === "light" ? 4.5 : 14);
    outputLight.intensity = act * (activeTheme === "light" ? 3.5 : 10);

    // Continuous living motion
    conveyorTex.texture.offset.y -= dt * 0.55;
    intakePackets.forEach((pkt) => {
      pkt.position.z -= dt * 1.15;
      if (pkt.position.z < -2.4) pkt.position.z = 2.0;
    });
    intakeSiloBars.forEach(({ mesh, phase }) => {
      const s = 0.6 + 0.38 * (0.5 + 0.5 * Math.sin(t * 1.8 + phase));
      mesh.scale.y = s;
    });
    st1ArmPivot.rotation.y = Math.sin(t * 0.9) * 0.38;
    st2NeedlePivot.rotation.z = -0.35 + Math.sin(t * 1.15) * 0.65;
    st3Drum.rotation.x += dt * 0.85;
    st4Carousel.rotation.y += dt * 0.48;
    st5Balance.rotation.z = Math.sin(t * 1.05) * 0.08;
    st5Levels.forEach(({ mesh, phase }) => {
      mesh.scale.y = 0.58 + 0.36 * (0.5 + 0.5 * Math.sin(t * 1.5 + phase));
    });
    engCore.rotation.y += dt * 0.22;
    gimbalOuter.rotation.x += dt * 0.32;
    gimbalOuter.rotation.z += dt * 0.18;
    gimbalInner.rotation.y -= dt * 0.42;
    dust.rotation.y += dt * 0.015;

    // Animated pipeline particles
    for (let i = 0; i < particleItems.length; i++) {
      const p = particleItems[i];
      if (t >= p.activateAt) {
        p.mesh.visible = true;
        const u = (p.offset + t * p.speed) % 1;
        p.curve.getPointAt(u, p.mesh.position);
      }
    }

    // Smooth camera walkthrough -> hero pullback -> subtle parallax
    if (t < TOTAL_TIMELINE_SEC) {
      const u = smoothstep(0, TOTAL_TIMELINE_SEC, t);
      camPosCurve.getPointAt(u, tmpPos);
      camLookCurve.getPointAt(u, tmpLook);
      camera.position.copy(tmpPos);
      camera.lookAt(tmpLook);
    } else {
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      camera.position.set(
        heroPos.x + pointer.x * 1.65,
        heroPos.y + pointer.y * 0.75,
        heroPos.z + Math.sin(t * 0.25) * 0.45
      );
      camera.lookAt(heroLook);
      revealNow();
    }

    // Subtle runway strip shimmer
    runwayStrips.forEach((strip, idx) => {
      strip.scale.y = 1 + Math.sin(t * 1.8 + idx) * 0.12 * act;
    });
  }

  function animate(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;
    elapsed += dt;
    updateHud(elapsed);
    updateScene(elapsed, dt);
    renderer.render(scene, camera);
  }

  function onResize() {
    if (disposed) return;
    const w = window.innerWidth;
    const h = Math.max(window.innerHeight, 1);
    camera.aspect = w / h;
    camera.fov = w <= 768 ? 58 : 48;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function onPointerMove(e) {
    pointer.tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    pointer.ty = -(e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
  }

  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  // Warm first frame, then hide loader
  updateScene(0.01, 0.016);
  renderer.render(scene, camera);
  ui.loader.classList.add("is-hidden");
  rafId = requestAnimationFrame(animate);

  return {
    applyTheme,
    skipToHero,
    dispose() {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      const seenGeo = new Set();
      const seenMat = new Set();
      scene.traverse((obj) => {
        if (obj.geometry && !seenGeo.has(obj.geometry)) {
          seenGeo.add(obj.geometry);
          obj.geometry.dispose();
        }
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (!seenMat.has(m)) {
              seenMat.add(m);
              m.dispose();
            }
          });
        }
      });
      conveyorTex.texture.dispose();
      waveTex.texture.dispose();
      placards.forEach((p) => p.texture.dispose());
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    },
  };
}

export default function (component) {
  const { data, parentElement, setTriggerValue } = component;
  const incomingTheme = data && data.theme === "light" ? "light" : "dark";

  // Reuse existing live instance on Python theme-sync reruns (prevents restart)
  if (parentElement.__rifInstance) {
    parentElement.__rifInstance.setTheme(incomingTheme);
    return parentElement.__rifCleanup;
  }

  const ui = buildOverlayDOM(data || {});
  parentElement.appendChild(ui.root);

  let currentTheme = incomingTheme;
  let threeCtrl = null;
  let usingFallback = false;

  const updateThemeButton = (t) => {
    ui.root.setAttribute("data-theme", t);
    ui.themeBtn.innerHTML = t === "light" ? data.sun_svg : data.moon_svg;
  };

  const setTheme = (nextTheme) => {
    const clean = nextTheme === "light" ? "light" : "dark";
    if (clean === currentTheme) return;
    currentTheme = clean;
    updateThemeButton(clean);
    if (threeCtrl) {
      threeCtrl.applyTheme(clean);
    } else if (usingFallback) {
      renderFallbackFactory(ui, clean);
    }
  };

  ui.themeBtn.addEventListener("click", () => {
    const next = currentTheme === "light" ? "dark" : "light";
    setTheme(next);
    setTriggerValue("theme", next);
  });

  ui.skipBtn.addEventListener("click", () => {
    if (threeCtrl) {
      threeCtrl.skipToHero();
    } else {
      ui.root.classList.add("is-revealed");
    }
  });

  ui.enterBtn.addEventListener("click", () => {
    ui.root.classList.add("is-exiting");
    setTimeout(() => {
      setTriggerValue("entered", true);
    }, 320);
  });

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const startFallback = () => {
    usingFallback = true;
    renderFallbackFactory(ui, currentTheme);
    ui.loader.classList.add("is-hidden");
    ui.stageCode.textContent = "READY";
    ui.stageName.textContent = "System Operational";
    ui.progress.style.width = "100%";
    const delay = prefersReduced ? 80 : 1100;
    setTimeout(() => {
      ui.root.classList.add("is-revealed");
    }, delay);
  };

  if (prefersReduced || !canUseWebGL()) {
    startFallback();
  } else {
    loadThreeWithTimeout(5500)
      .then((THREE) => {
        if (!ui.root.isConnected) return;
        try {
          threeCtrl = createThreeFactory(THREE, ui, currentTheme, {});
        } catch {
          startFallback();
        }
      })
      .catch(() => {
        if (!ui.root.isConnected) return;
        startFallback();
      });
  }

  const cleanup = () => {
    if (threeCtrl) {
      threeCtrl.dispose();
      threeCtrl = null;
    }
    if (ui.root && ui.root.parentNode) {
      ui.root.parentNode.removeChild(ui.root);
    }
    delete parentElement.__rifInstance;
    delete parentElement.__rifCleanup;
  };

  parentElement.__rifInstance = { setTheme };
  parentElement.__rifCleanup = cleanup;
  return cleanup;
}

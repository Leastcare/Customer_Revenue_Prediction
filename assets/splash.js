/* Revenue Intelligence Factory — Strict 5-Second Auto-Transition 3D Splash
 * Streamlit components.v2 ES module.
 *
 * Wall-clock hard ceiling: 5,000 ms from mount. Automatically fades out at
 * 4,650 ms and triggers transition into the existing dashboard at 5,000 ms
 * with zero user interaction required.
 */

const THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js";
const TOTAL_DURATION_SEC = 5.0;
const MAX_DURATION_MS = 5000;
const FADE_START_MS = 4650;
const TITLE_REVEAL_SEC = 3.92;
const CDN_TIMEOUT_MS = 1800;

const STAGES = [
  { t: 0.0, code: "01 / 05", name: "Foundation Assembly" },
  { t: 1.0, code: "02 / 05", name: "Five Processing Stations" },
  { t: 2.0, code: "03 / 05", name: "Data Pipeline Integration" },
  { t: 3.0, code: "04 / 05", name: "Linear Regression Engine" },
  { t: 4.0, code: "05 / 05", name: "Revenue Intelligence Ready" },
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
    outputGlow: 0x38bdf8,
    particle: 0xe9d5ff,
    labelBg: "rgba(18, 14, 48, 0.84)",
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
    outputGlow: 0x0d9488,
    particle: 0x0f766e,
    labelBg: "rgba(255, 255, 255, 0.92)",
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

function loadThreeWithTimeout(ms = CDN_TIMEOUT_MS) {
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

  root.innerHTML = `
    <div class="rif-canvas-wrap" data-role="canvas"></div>
    <div class="rif-vignette"></div>
    <div class="rif-scrim"></div>

    <div class="rif-topbar">
      <div class="rif-brand-mark">
        ${data.logo_svg || ""}
        <span>Revenue Intelligence Factory</span>
      </div>
    </div>

    <div class="rif-stage-hud" data-role="hud">
      <div class="rif-stage-row">
        <span class="rif-stage-index" data-role="stage-code">01 / 05</span>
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
    </div>
  `;

  return {
    root,
    canvasWrap: root.querySelector('[data-role="canvas"]'),
    stageCode: root.querySelector('[data-role="stage-code"]'),
    stageName: root.querySelector('[data-role="stage-name"]'),
    progress: root.querySelector('[data-role="progress"]'),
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

        <rect x="44" y="156" width="146" height="108" rx="12" fill="${cardBg}" stroke="${strokeMain}" stroke-width="1.6"/>
        <text x="117" y="198" text-anchor="middle" fill="${textSub}" font-size="9.5" font-weight="600" letter-spacing="1.4">INTAKE</text>
        <text x="117" y="218" text-anchor="middle" fill="${textMain}" font-size="11.5" font-weight="700">DATA INTAKE</text>
        <text x="117" y="236" text-anchor="middle" fill="${textSub}" font-size="9">Online Retail II</text>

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

        <rect x="560" y="138" width="170" height="144" rx="14" fill="${cardBg}" stroke="${strokeMain}" stroke-width="2"/>
        <circle class="rif-pulse-node" cx="645" cy="186" r="24" fill="none" stroke="${strokeMain}" stroke-width="1.5" stroke-dasharray="6 4"/>
        <line x1="622" y1="196" x2="668" y2="174" stroke="${strokeMain}" stroke-width="2"/>
        <text x="645" y="234" text-anchor="middle" fill="${textSub}" font-size="9.5" font-weight="600" letter-spacing="1.4">PREDICTION ENGINE</text>
        <text x="645" y="254" text-anchor="middle" fill="${textMain}" font-size="12" font-weight="700">LINEAR REGRESSION</text>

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

  const r = 16;
  ctx.fillStyle = palette.labelBg;
  ctx.strokeStyle = palette.labelBorder;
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

  ctx.strokeStyle = palette.labelSub;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(22, 18);
  ctx.lineTo(66, 18);
  ctx.moveTo(width - 66, height - 18);
  ctx.lineTo(width - 22, height - 18);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = palette.labelSub;
  ctx.font = "600 20px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  ctx.fillText(subtitle.toUpperCase(), width / 2, height * 0.36);

  ctx.fillStyle = palette.labelTitle;
  ctx.font = "700 32px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
  ctx.fillText(title.toUpperCase(), width / 2, height * 0.68);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawConveyorTexture(THREE, palette) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = palette.conveyorA;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = palette.conveyorB;
  for (let y = 0; y < 256; y += 32) {
    ctx.fillRect(0, y, 256, 12);
  }
  ctx.strokeStyle = palette.labelBorder;
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 0, 240, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3.5);
  return tex;
}

function drawWaveformGridTexture(THREE, palette) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = palette.labelBg;
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = palette.labelBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, 504, 248);

  ctx.strokeStyle = palette.labelBorder;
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
  ctx.strokeStyle = palette.labelSub;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(28, 28);
  ctx.lineTo(28, 222);
  ctx.lineTo(484, 222);
  ctx.stroke();

  ctx.fillStyle = palette.labelSub;
  ctx.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  ctx.textAlign = "right";
  ctx.fillText("ILLUSTRATIVE REVENUE TREND", 478, 24);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function updateHudFromClock(ui, t, state) {
  let idx = 0;
  for (let i = STAGES.length - 1; i >= 0; i--) {
    if (t >= STAGES[i].t) {
      idx = i;
      break;
    }
  }
  if (idx !== state.lastStageIdx) {
    state.lastStageIdx = idx;
    ui.stageCode.textContent = STAGES[idx].code;
    ui.stageName.textContent = STAGES[idx].name;
  }
  ui.progress.style.width = `${(clamp01(t / TOTAL_DURATION_SEC) * 100).toFixed(1)}%`;
  if (t >= TITLE_REVEAL_SEC && !state.revealed) {
    state.revealed = true;
    ui.root.classList.add("is-revealed");
  }
}

function createThreeFactory(THREE, ui, theme, mountTimeMs, hudState) {
  const tier = getTier();
  const isMobile = tier === "mobile";
  const isTablet = tier === "tablet";
  const pixelRatio = isMobile
    ? Math.min(window.devicePixelRatio || 1, 1.25)
    : isTablet
      ? Math.min(window.devicePixelRatio || 1, 1.5)
      : Math.min(window.devicePixelRatio || 1, 2.0);
  const seg = isMobile ? 16 : 24;
  const particlesPerPipe = isMobile ? 3 : isTablet ? 5 : 7;

  const activeTheme = theme === "light" ? "light" : "dark";
  const pal = PALETTES[activeTheme];
  let disposed = false;
  let lastFrame = performance.now();
  let rafId = null;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(pal.fogColor, pal.fogDensity);

  const camera = new THREE.PerspectiveCamera(
    isMobile ? 58 : 48,
    window.innerWidth / Math.max(window.innerHeight, 1),
    0.1,
    140
  );
  camera.position.set(0, 3.0, 30.0);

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
  scene.add(new THREE.AmbientLight(pal.ambientColor, pal.ambientInt));
  scene.add(new THREE.HemisphereLight(pal.hemiSky, pal.hemiGround, pal.hemiInt));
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

  // Shared materials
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
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const matAccent = new THREE.MeshStandardMaterial({
    color: pal.accent,
    emissive: pal.accent,
    emissiveIntensity: 0.24,
    metalness: 0.2,
    roughness: 0.2,
  });
  const matAccentBright = new THREE.MeshStandardMaterial({
    color: pal.accentBright,
    emissive: pal.accent,
    emissiveIntensity: 0.36,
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
    opacity: 0.45,
  });
  const matParticle = new THREE.MeshBasicMaterial({ color: pal.particle });

  const conveyorTex = drawConveyorTexture(THREE, pal);
  const matConveyor = new THREE.MeshStandardMaterial({
    map: conveyorTex,
    roughness: 0.55,
    metalness: 0.35,
  });

  const texturesToDispose = [conveyorTex];

  function makePlacard(title, subtitle, w = 4.3, h = 1.24) {
    const tex = drawPlacardTexture(THREE, title, subtitle, pal);
    texturesToDispose.push(tex);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  }

  const buildItems = [];
  function registerBuild(obj, tStart, tEnd, dropDist = 2.8) {
    buildItems.push({ obj, baseY: obj.position.y, tStart, tEnd, dropDist });
  }

  // ------------------------------------------------------------------
  // 0.0–1.0s — FOUNDATION & INDUSTRIAL HALL
  // ------------------------------------------------------------------
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(58, 76), matFloor);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -0.02, -3);
  scene.add(floor);

  const gridHelper = new THREE.GridHelper(64, 48, pal.gridMain, pal.gridSub);
  gridHelper.position.set(0, 0.01, -3);
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0;
  scene.add(gridHelper);

  [-3.8, 3.8].forEach((rx) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 52), matAccent);
    strip.position.set(rx, 0.02, -3);
    scene.add(strip);
  });

  [22, 14, 6, -2, -10, -18, -26].forEach((az, i) => {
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

    const beam = new THREE.Mesh(new THREE.BoxGeometry(27.2, 0.72, 0.85), matMetal);
    beam.position.set(0, 11.1, 0);
    arch.add(beam);
    const lowerTrim = new THREE.Mesh(new THREE.BoxGeometry(24.0, 0.09, 0.16), matAccentBright);
    lowerTrim.position.set(0, 10.7, 0);
    arch.add(lowerTrim);
    const roofGlass = new THREE.Mesh(new THREE.BoxGeometry(25.2, 0.08, 3.2), matGlass);
    roofGlass.position.set(0, 11.55, 0);
    arch.add(roofGlass);

    scene.add(arch);
    registerBuild(arch, 0.08 + i * 0.08, 0.56 + i * 0.07, 4.6);
  });

  // Compact Customer Data Intake bay assembling with the foundation
  const intakeGroup = new THREE.Group();
  intakeGroup.position.set(0, 0, 18);
  const intakeBase = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.45, 5.4), matMetalDark);
  intakeBase.position.set(0, 0.225, 0);
  intakeGroup.add(intakeBase);
  [-4.2, -2.5, 2.5, 4.2].forEach((sx) => {
    const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.72, 0.35, seg), matMetalLight);
    capBot.position.set(sx, 0.6, 0);
    intakeGroup.add(capBot);
    const glassCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 3.4, seg, 1, true), matGlass);
    glassCyl.position.set(sx, 2.45, 0);
    intakeGroup.add(glassCyl);
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.64, 0.3, seg), matMetalLight);
    capTop.position.set(sx, 4.3, 0);
    intakeGroup.add(capTop);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.6, 10), matAccent);
    bar.position.set(sx, 2.0, 0);
    intakeGroup.add(bar);
  });
  [-0.95, 0.95].forEach((cx) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.5, 5.0), matMetal);
    frame.position.set(cx, 0.7, -0.4);
    intakeGroup.add(frame);
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 4.8), matConveyor);
    belt.position.set(cx, 0.98, -0.4);
    intakeGroup.add(belt);
  });
  const portalBeam = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.48, 0.8), matMetalLight);
  portalBeam.position.set(0, 4.9, 0);
  intakeGroup.add(portalBeam);
  const intakeLabel = makePlacard("CUSTOMER DATA INTAKE", "ONLINE RETAIL II DATASET", 4.9, 1.38);
  intakeLabel.position.set(0, 6.05, 0.25);
  intakeGroup.add(intakeLabel);
  scene.add(intakeGroup);
  registerBuild(intakeGroup, 0.45, 1.0, 3.4);

  // Subtle ambient motes
  const dustCount = isMobile ? 48 : 120;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 28;
    dustPos[i * 3 + 1] = 0.6 + Math.random() * 10;
    dustPos[i * 3 + 2] = -28 + Math.random() * 54;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({ color: pal.accentBright, size: 0.09, transparent: true, opacity: 0.42 });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  // ------------------------------------------------------------------
  // 1.0–2.0s — FIVE DISTINCT FEATURE PROCESSING STATIONS
  // ------------------------------------------------------------------
  function makePedestal(parent, w = 3.9, d = 3.5) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.42, d), matMetalDark);
    base.position.set(0, 0.21, 0);
    parent.add(base);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.07, d + 0.08), matAccent);
    rim.position.set(0, 0.44, 0);
    parent.add(rim);
  }

  // 1. Total Quantity
  const st1 = new THREE.Group();
  st1.position.set(-8.0, 0, 9.0);
  st1.rotation.y = 0.28;
  makePedestal(st1);
  [
    [-0.7, 0.8, -0.4], [0, 0.8, -0.4], [0.7, 0.8, -0.4],
    [-0.7, 1.45, -0.4], [0, 1.45, -0.4], [0.7, 1.45, -0.4],
    [-0.35, 2.1, -0.4], [0.35, 2.1, -0.4], [0, 2.75, -0.4],
  ].forEach(([x, y, z], i) => {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.56), i % 3 === 0 ? matAccent : matMetalLight);
    cube.position.set(x, y, z);
    st1.add(cube);
  });
  const st1Glass = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.0, 1.6), matGlass);
  st1Glass.position.set(0, 1.95, -0.4);
  st1.add(st1Glass);
  const st1Arm = new THREE.Group();
  st1Arm.position.set(-1.35, 0.55, 0.85);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.8, 12), matMetal);
  mast.position.set(0, 0.9, 0);
  st1Arm.add(mast);
  const forearm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 0.18), matMetalLight);
  forearm.position.set(0.65, 1.75, 0);
  st1Arm.add(forearm);
  st1.add(st1Arm);
  const lbl1 = makePlacard("TOTAL QUANTITY", "STATION 01");
  lbl1.position.set(0, 4.45, 0);
  lbl1.rotation.y = 0.2;
  st1.add(lbl1);
  scene.add(st1);
  registerBuild(st1, 1.0, 1.38, 3.0);

  // 2. Average Price
  const st2 = new THREE.Group();
  st2.position.set(8.0, 0, 9.0);
  st2.rotation.y = -0.28;
  makePedestal(st2);
  const st2Col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 3.1, seg), matMetal);
  st2Col.position.set(0, 1.95, -0.3);
  st2.add(st2Col);
  const st2Ring = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.08, 10, 32), matAccentBright);
  st2Ring.position.set(0, 2.45, 0.6);
  st2.add(st2Ring);
  const st2Backing = new THREE.Mesh(new THREE.CircleGeometry(1.16, 28), matGlass);
  st2Backing.position.set(0, 2.45, 0.56);
  st2.add(st2Backing);
  const st2NeedlePivot = new THREE.Group();
  st2NeedlePivot.position.set(0, 2.45, 0.66);
  const needle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 0.05), matAccentBright);
  needle.position.set(0, 0.42, 0);
  st2NeedlePivot.add(needle);
  st2.add(st2NeedlePivot);
  const lbl2 = makePlacard("AVERAGE PRICE", "STATION 02");
  lbl2.position.set(0, 4.45, 0);
  lbl2.rotation.y = -0.2;
  st2.add(lbl2);
  scene.add(st2);
  registerBuild(st2, 1.14, 1.52, 3.0);

  // 3. Number of Transactions
  const st3 = new THREE.Group();
  st3.position.set(-9.0, 0, 1.5);
  st3.rotation.y = 0.42;
  makePedestal(st3);
  const st3Drum = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 2.2, seg), matMetalLight);
  st3Drum.rotation.z = Math.PI / 2;
  st3Drum.position.set(0, 2.1, -0.1);
  st3.add(st3Drum);
  [-0.75, 0, 0.75].forEach((rx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.045, 8, 24), matAccentBright);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(rx, 0, 0);
    st3Drum.add(ring);
  });
  [-1.32, 1.32].forEach((px) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.6, 0.55), matMetal);
    post.position.set(px, 1.7, -0.1);
    st3.add(post);
  });
  const scanner = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 0.68), matAccent);
  scanner.position.set(0, 3.25, 0.4);
  st3.add(scanner);
  const lbl3 = makePlacard("NUMBER OF TRANSACTIONS", "STATION 03", 4.9, 1.24);
  lbl3.position.set(0, 4.45, 0);
  lbl3.rotation.y = 0.25;
  st3.add(lbl3);
  scene.add(st3);
  registerBuild(st3, 1.28, 1.66, 3.0);

  // 4. Number of Products
  const st4 = new THREE.Group();
  st4.position.set(9.0, 0, 1.5);
  st4.rotation.y = -0.42;
  makePedestal(st4);
  const st4Carousel = new THREE.Group();
  st4Carousel.position.set(0, 1.2, 0);
  st4Carousel.add(new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.55, 0.28, seg), matMetalLight));
  [
    new THREE.BoxGeometry(0.42, 0.42, 0.42),
    new THREE.OctahedronGeometry(0.28),
    new THREE.CylinderGeometry(0.22, 0.22, 0.48, 10),
    new THREE.BoxGeometry(0.34, 0.54, 0.34),
    new THREE.CylinderGeometry(0.18, 0.28, 0.46, 6),
    new THREE.DodecahedronGeometry(0.25),
  ].forEach((geo, idx) => {
    const a = (idx / 6) * Math.PI * 2;
    const item = new THREE.Mesh(geo, idx % 2 === 0 ? matAccent : matMetal);
    item.position.set(Math.cos(a) * 0.92, 0.42, Math.sin(a) * 0.92);
    st4Carousel.add(item);
  });
  st4.add(st4Carousel);
  const st4Dome = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 2.2, seg, 1, true), matGlass);
  st4Dome.position.set(0, 2.25, 0);
  st4.add(st4Dome);
  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.9, 12), matAccentBright);
  spindle.position.set(0, 2.0, 0);
  st4.add(spindle);
  const lbl4 = makePlacard("NUMBER OF PRODUCTS", "STATION 04", 4.6, 1.24);
  lbl4.position.set(0, 4.45, 0);
  lbl4.rotation.y = -0.25;
  st4.add(lbl4);
  scene.add(st4);
  registerBuild(st4, 1.42, 1.80, 3.0);

  // 5. Average Quantity (Open volumetric bridge gantry spanning the aisle)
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
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 3.2, 14), matAccent);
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
  scene.add(st5);
  registerBuild(st5, 1.56, 1.98, 4.0);

  // ------------------------------------------------------------------
  // 2.0–3.0s — GLOWING DATA PIPELINES + PARTICLES
  // ------------------------------------------------------------------
  const pipelineMeshes = [];
  const particleItems = [];

  function addPipeline(points, isOutput, tStart, tEnd) {
    const curve = new THREE.CatmullRomCurve3(points);
    const radius = isOutput ? 0.26 : 0.14;
    const tubularSegments = isMobile ? 24 : 40;
    const outerGeo = new THREE.TubeGeometry(curve, tubularSegments, radius, 8, false);
    const totalCount = outerGeo.index ? outerGeo.index.count : outerGeo.attributes.position.count;
    outerGeo.setDrawRange(0, 0);
    scene.add(new THREE.Mesh(outerGeo, matGlass));

    const coreGeo = new THREE.TubeGeometry(curve, tubularSegments, radius * 0.36, 8, false);
    coreGeo.setDrawRange(0, 0);
    scene.add(new THREE.Mesh(coreGeo, isOutput ? matOutputGlow : matAccent));

    pipelineMeshes.push({ outerGeo, coreGeo, totalCount, tStart, tEnd });

    const pGeo = new THREE.SphereGeometry(isOutput ? 0.16 : 0.11, 8, 8);
    const count = isOutput ? particlesPerPipe + 2 : particlesPerPipe;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(pGeo, isOutput ? matOutputGlow : matParticle);
      m.visible = false;
      scene.add(m);
      particleItems.push({
        mesh: m,
        curve,
        offset: i / count,
        speed: isOutput ? 0.85 : 0.65 + (i % 3) * 0.08,
        activateAt: tEnd - 0.15,
      });
    }
  }

  // Five feature station pipelines -> Linear Regression Engine
  addPipeline([new THREE.Vector3(-6.8, 1.2, 7.6), new THREE.Vector3(-5.8, 1.3, 0.2), new THREE.Vector3(-4.2, 2.0, -6.5), new THREE.Vector3(-2.6, 2.2, -9.8)], false, 2.0, 2.75);
  addPipeline([new THREE.Vector3(6.8, 1.2, 7.6), new THREE.Vector3(5.8, 1.3, 0.2), new THREE.Vector3(4.2, 2.0, -6.5), new THREE.Vector3(2.6, 2.2, -9.8)], false, 2.05, 2.8);
  addPipeline([new THREE.Vector3(-7.4, 1.4, 0.4), new THREE.Vector3(-5.4, 1.9, -5.2), new THREE.Vector3(-2.4, 2.8, -9.6)], false, 2.1, 2.85);
  addPipeline([new THREE.Vector3(7.4, 1.4, 0.4), new THREE.Vector3(5.4, 1.9, -5.2), new THREE.Vector3(2.4, 2.8, -9.6)], false, 2.15, 2.9);
  addPipeline([new THREE.Vector3(0, 5.2, -1.9), new THREE.Vector3(0, 4.9, -5.8), new THREE.Vector3(0, 4.0, -9.2)], false, 2.2, 2.95);

  // Output conduit -> Revenue Output Terminal
  addPipeline([new THREE.Vector3(0, 2.35, -14.3), new THREE.Vector3(0, 2.1, -18.5), new THREE.Vector3(0, 1.95, -22.2)], true, 3.35, 3.92);

  // ------------------------------------------------------------------
  // 3.0–4.0s — LINEAR REGRESSION ENGINE & OUTPUT TERMINAL
  // ------------------------------------------------------------------
  const engine = new THREE.Group();
  engine.position.set(0, 0, -11.5);

  const engBase = new THREE.Mesh(new THREE.CylinderGeometry(3.85, 4.35, 0.9, 8), matMetalDark);
  engBase.position.set(0, 0.45, 0);
  engine.add(engBase);

  const engRingBase = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.11, 10, 8), matAccentBright);
  engRingBase.rotation.x = Math.PI / 2;
  engRingBase.position.set(0, 0.94, 0);
  engine.add(engRingBase);

  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.4, 0.56), matMetal);
    rib.position.set(Math.cos(angle) * 2.88, 3.6, Math.sin(angle) * 2.88);
    rib.rotation.y = -angle;
    engine.add(rib);
  }

  const engChamber = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.65, 5.0, seg, 1, true), matGlass);
  engChamber.position.set(0, 3.55, 0);
  engine.add(engChamber);

  const engCap = new THREE.Mesh(new THREE.CylinderGeometry(3.45, 3.15, 0.85, 8), matMetalLight);
  engCap.position.set(0, 6.45, 0);
  engine.add(engCap);

  const engCore = new THREE.Group();
  engCore.position.set(0, 3.55, 0);
  const planeMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 2.4, 8, 6), matWire);
  planeMesh.rotation.set(-0.62, 0.35, 0.24);
  engCore.add(planeMesh);
  const solidPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.1, 2.4),
    new THREE.MeshBasicMaterial({ color: pal.core, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
  );
  solidPlane.rotation.copy(planeMesh.rotation);
  engCore.add(solidPlane);
  engCore.add(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 4.4, 12), matCoreGlow));

  const dotGeo = new THREE.SphereGeometry(0.09, 8, 8);
  [
    [-1.1, 0.65, 0.45], [-0.5, 0.25, -0.35], [0.2, -0.1, 0.55],
    [0.85, -0.42, -0.25], [1.15, -0.55, 0.38], [-0.8, 0.35, -0.5],
  ].forEach(([dx, dy, dz]) => {
    const dot = new THREE.Mesh(dotGeo, matAccentBright);
    dot.position.set(dx, dy, dz);
    engCore.add(dot);
  });

  const gimbalOuter = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.055, 10, 42), matAccent);
  engCore.add(gimbalOuter);
  const gimbalInner = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.045, 10, 36), matAccentBright);
  gimbalInner.rotation.x = Math.PI / 3;
  engCore.add(gimbalInner);
  engine.add(engCore);

  const engLabel = makePlacard("LINEAR REGRESSION", "PREDICTION ENGINE", 4.9, 1.38);
  engLabel.position.set(0, 8.05, 0.4);
  engine.add(engLabel);
  scene.add(engine);
  registerBuild(engine, 2.85, 3.55, 4.8);

  // Revenue Output Terminal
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
  texturesToDispose.push(waveTex);
  const waveMat = new THREE.MeshBasicMaterial({ map: waveTex, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
  const waveScreen = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 5.1), waveMat);
  waveScreen.position.set(0, 4.75, -0.4);
  terminal.add(waveScreen);

  const wavePts = [-1.45, -1.25, -0.82, -0.96, -0.35, 0.12, -0.1, 0.55, 0.92, 1.28, 1.62].map(
    (hy, idx, arr) => new THREE.Vector3(-4.5 + (idx / (arr.length - 1)) * 9.0, 4.72 + hy, -0.22)
  );
  const waveCurve = new THREE.CatmullRomCurve3(wavePts);
  const waveTubeGeo = new THREE.TubeGeometry(waveCurve, isMobile ? 36 : 64, 0.095, 8, false);
  const waveTotalCount = waveTubeGeo.index ? waveTubeGeo.index.count : waveTubeGeo.attributes.position.count;
  waveTubeGeo.setDrawRange(0, 0);
  terminal.add(new THREE.Mesh(waveTubeGeo, matOutputGlow));

  const waveNodes = wavePts.map((pt) => {
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), matOutputGlow);
    n.position.copy(pt);
    n.scale.setScalar(0.001);
    terminal.add(n);
    return n;
  });

  const termLabel = makePlacard("CUSTOMER REVENUE PREDICTION", "REVENUE INTELLIGENCE", 5.8, 1.38);
  termLabel.position.set(0, 8.25, -0.2);
  terminal.add(termLabel);
  scene.add(terminal);
  registerBuild(terminal, 3.25, 3.85, 3.8);

  // Smooth cinematic ground-level camera walkthrough -> hero composition within 5.0s
  const camPosCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 3.0, 30.0),    // 0.0s: Entrance
    new THREE.Vector3(0.0, 3.0, 14.5),    // 1.2s: Five stations flanking
    new THREE.Vector3(0.0, 2.8, 0.5),     // 2.4s: Pipeline corridor under Station 05
    new THREE.Vector3(5.2, 3.6, -5.0),    // 3.5s: Linear Regression Engine activation
    new THREE.Vector3(8.6, 7.0, 12.2),    // 4.5–5.0s: Completed factory hero reveal
  ]);

  const camLookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 2.3, 10.0),
    new THREE.Vector3(0.0, 2.6, 1.5),
    new THREE.Vector3(0.0, 3.1, -11.5),
    new THREE.Vector3(0.0, 3.6, -11.5),
    new THREE.Vector3(0.0, 2.5, -10.0),
  ]);

  const tmpPos = new THREE.Vector3();
  const tmpLook = new THREE.Vector3();

  function updateScene(t, dt) {
    // 0–1s Foundation grid
    gridHelper.material.opacity = easeOutCubic(smoothstep(0.0, 0.9, t)) * 0.72;

    // Progressive assembly
    for (let i = 0; i < buildItems.length; i++) {
      const it = buildItems[i];
      const p = easeOutCubic(smoothstep(it.tStart, it.tEnd, t));
      it.obj.visible = p > 0.001;
      it.obj.position.y = it.baseY - (1 - p) * it.dropDist;
    }

    // Placards fade in cleanly
    intakeLabel.material.opacity = smoothstep(0.75, 1.1, t);
    lbl1.material.opacity = smoothstep(1.22, 1.55, t);
    lbl2.material.opacity = smoothstep(1.36, 1.68, t);
    lbl3.material.opacity = smoothstep(1.50, 1.82, t);
    lbl4.material.opacity = smoothstep(1.64, 1.96, t);
    lbl5.material.opacity = smoothstep(1.78, 2.08, t);
    engLabel.material.opacity = smoothstep(3.3, 3.72, t);
    termLabel.material.opacity = smoothstep(3.65, 4.05, t);

    // 2–3s Pipelines draw
    for (let i = 0; i < pipelineMeshes.length; i++) {
      const pm = pipelineMeshes[i];
      const p = easeOutCubic(smoothstep(pm.tStart, pm.tEnd, t));
      const draw = Math.floor(pm.totalCount * p);
      pm.outerGeo.setDrawRange(0, draw);
      pm.coreGeo.setDrawRange(0, draw);
    }

    // 3–4s Engine & terminal activation
    const act = smoothstep(3.05, 3.9, t);
    matAccent.emissiveIntensity = 0.24 + act * 0.65;
    matAccentBright.emissiveIntensity = 0.36 + act * 0.85;
    matCoreGlow.emissiveIntensity = 0.4 + act * 0.95;
    matOutputGlow.emissiveIntensity = 0.45 + act * 0.95;
    coreLight.intensity = act * (activeTheme === "light" ? 4.5 : 14);
    outputLight.intensity = act * (activeTheme === "light" ? 3.5 : 10);

    waveMat.opacity = smoothstep(3.45, 3.9, t) * 0.94;
    const waveProg = easeOutCubic(smoothstep(3.55, 4.35, t));
    waveTubeGeo.setDrawRange(0, Math.floor(waveTotalCount * waveProg));
    waveNodes.forEach((n, idx) => {
      const threshold = idx / (waveNodes.length - 1);
      n.scale.setScalar(Math.max(0.001, easeOutCubic(smoothstep(threshold - 0.08, threshold + 0.06, waveProg))));
    });

    // Subtle mechanical motion
    conveyorTex.offset.y -= dt * 0.95;
    st1Arm.rotation.y = Math.sin(t * 2.1) * 0.38;
    st2NeedlePivot.rotation.z = -0.35 + Math.sin(t * 2.4) * 0.65;
    st3Drum.rotation.x += dt * 1.4;
    st4Carousel.rotation.y += dt * 0.9;
    st5Balance.rotation.z = Math.sin(t * 2.0) * 0.08;
    st5Levels.forEach(({ mesh, phase }) => {
      mesh.scale.y = 0.58 + 0.36 * (0.5 + 0.5 * Math.sin(t * 2.8 + phase));
    });
    engCore.rotation.y += dt * 0.55;
    gimbalOuter.rotation.x += dt * 0.65;
    gimbalOuter.rotation.z += dt * 0.35;
    gimbalInner.rotation.y -= dt * 0.75;
    dust.rotation.y += dt * 0.02;

    // Flowing data particles
    for (let i = 0; i < particleItems.length; i++) {
      const p = particleItems[i];
      if (t >= p.activateAt) {
        p.mesh.visible = true;
        p.curve.getPointAt((p.offset + t * p.speed) % 1, p.mesh.position);
      }
    }

    // Camera walkthrough mapped to wall clock 0.0 → 4.5s, resting on hero reveal 4.5 → 5.0s
    const u = smoothstep(0, 4.45, t);
    camPosCurve.getPointAt(u, tmpPos);
    camLookCurve.getPointAt(u, tmpLook);
    camera.position.copy(tmpPos);
    camera.lookAt(tmpLook);
  }

  function animate(now) {
    if (disposed) return;
    const elapsed = (now - mountTimeMs) / 1000;
    if (elapsed >= TOTAL_DURATION_SEC) return;
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;
    updateHudFromClock(ui, elapsed, hudState);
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

  window.addEventListener("resize", onResize);

  const initialElapsed = Math.min(TOTAL_DURATION_SEC, (performance.now() - mountTimeMs) / 1000);
  updateHudFromClock(ui, initialElapsed, hudState);
  updateScene(initialElapsed, 0.016);
  renderer.render(scene, camera);
  rafId = requestAnimationFrame(animate);

  return {
    dispose() {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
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
      texturesToDispose.forEach((tex) => tex.dispose());
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    },
  };
}

export default function (component) {
  const { data, parentElement, setTriggerValue } = component;

  // Guard against re-initializing on any rerun while the 5-second timer is active
  if (parentElement.__rifActive) {
    return parentElement.__rifCleanup;
  }
  parentElement.__rifActive = true;

  const theme = data && data.theme === "light" ? "light" : "dark";
  const ui = buildOverlayDOM(data || {});
  parentElement.appendChild(ui.root);

  const mountTimeMs = performance.now();
  const hudState = { lastStageIdx: -1, revealed: false };
  let threeCtrl = null;
  let fallbackRafId = null;
  let hasExited = false;
  let disposed = false;

  // STRICT 5-SECOND AUTO-TRANSITION (starts immediately on mount, never delayed by CDN/WebGL)
  const triggerExit = () => {
    if (hasExited || disposed) return;
    hasExited = true;
    ui.progress.style.width = "100%";
    ui.root.classList.add("is-exiting");
    setTriggerValue("entered", true);
  };

  const fadeTimer = setTimeout(() => {
    if (!disposed) {
      ui.root.classList.add("is-revealed");
      ui.root.classList.add("is-exiting");
    }
  }, FADE_START_MS);

  const exitTimer = setTimeout(triggerExit, MAX_DURATION_MS);

  const startFallback = () => {
    if (disposed || threeCtrl) return;
    renderFallbackFactory(ui, theme);
    const tick = (now) => {
      if (disposed || hasExited) return;
      const elapsed = (now - mountTimeMs) / 1000;
      updateHudFromClock(ui, elapsed, hudState);
      if (elapsed < TOTAL_DURATION_SEC) {
        fallbackRafId = requestAnimationFrame(tick);
      }
    };
    fallbackRafId = requestAnimationFrame(tick);
  };

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !canUseWebGL()) {
    startFallback();
  } else {
    // Show lightweight SVG immediately so frame 0 is never blank while Three.js loads
    startFallback();
    loadThreeWithTimeout(CDN_TIMEOUT_MS)
      .then((THREE) => {
        if (disposed || hasExited || !ui.root.isConnected) return;
        // Skip WebGL mount if too little time remains before the hard 5-second exit
        if (performance.now() - mountTimeMs >= 3600) return;
        if (fallbackRafId !== null) {
          cancelAnimationFrame(fallbackRafId);
          fallbackRafId = null;
        }
        ui.canvasWrap.innerHTML = "";
        try {
          threeCtrl = createThreeFactory(THREE, ui, theme, mountTimeMs, hudState);
        } catch {
          startFallback();
        }
      })
      .catch(() => {
        // Fallback already running smoothly until the 5-second exit timer fires.
      });
  }

  const cleanup = () => {
    disposed = true;
    clearTimeout(fadeTimer);
    clearTimeout(exitTimer);
    if (fallbackRafId !== null) {
      cancelAnimationFrame(fallbackRafId);
      fallbackRafId = null;
    }
    if (threeCtrl) {
      threeCtrl.dispose();
      threeCtrl = null;
    }
    if (ui.root && ui.root.parentNode) {
      ui.root.parentNode.removeChild(ui.root);
    }
    delete parentElement.__rifActive;
    delete parentElement.__rifCleanup;
  };

  parentElement.__rifCleanup = cleanup;
  return cleanup;
}

import { Renderer, Program, Mesh, Triangle, Plane, Texture, RenderTarget } from 'https://esm.sh/ogl@1.0.11';

export const DEFAULT_ITEMS = [
  {
    index: '01',
    category: 'MACHINE LEARNING',
    title: 'Stock Price Movement Predictor',
    subtitle: 'Machine Learning',
    description:
      'Developed a machine learning model to predict next-day price movements of the S&P 500 ETF (SPY). Engineered technical indicators and compared Random Forest classifiers against baseline models using time-based evaluation.',
    tags: 'Python · Pandas · NumPy · Scikit-learn · yfinance',
    tools: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'yfinance'],
    deliverables: [
      'Technical indicator feature engineering pipeline',
      'Time-based walk-forward evaluation against baselines',
      'Random Forest classification & performance analysis'
    ],
    link: 'https://github.com/anshpandey7/Stock-Price-Movement-Predictor'
  },
  {
    index: '02',
    category: 'MULTI-AGENT AI',
    title: 'TriGuard AI',
    subtitle: 'Multi-Agent AI',
    description:
      'Built an AI-powered trading system using specialized agents for market analysis, risk assessment, and automated trade execution. Integrated policy enforcement, structured intent processing, and audit logging for controlled trading workflows.',
    tags: 'Python · FastAPI · Multi-Agent Systems',
    tools: ['Python', 'FastAPI', 'Multi-Agent Systems'],
    deliverables: [
      'Specialized market analysis, risk & execution agents',
      'Policy enforcement & structured intent processing',
      'Complete audit logging for controlled workflows'
    ],
    link: 'https://github.com/anshpandey7/Triguard-AI'
  },
  {
    index: '03',
    category: 'AI & WEB DEVELOPMENT',
    title: 'HotelGPT',
    subtitle: 'AI & Web Development',
    description:
      'Built an AI-powered hotel management and analytics platform featuring interactive dashboards, guest management, and reservation workflows. Provides revenue insights, booking analytics, and AI-powered recommendations.',
    tags: 'Next.js · TypeScript · Tailwind CSS',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    deliverables: [
      'Interactive analytics & revenue insights dashboard',
      'Guest management & end-to-end reservation workflows',
      'AI-powered operational recommendations'
    ],
    link: 'https://github.com/anshpandey7/HotelGPT'
  },
  {
    index: '04',
    category: 'EDGE AI · COMPUTER VISION',
    title: 'DefectSense Edge',
    subtitle: 'Edge AI · Computer Vision',
    description:
      'Developed an on-device AI-powered visual inspection system for real-time industrial defect detection and quality control. Combines computer vision, severity scoring, and local LLM-based reasoning to deliver actionable insights without cloud dependency.',
    tags: 'Python · Raspberry Pi 5 · OpenCV · FastAPI · Llama',
    tools: ['Python', 'Raspberry Pi 5', 'OpenCV', 'FastAPI', 'Llama'],
    deliverables: [
      'Real-time on-device computer vision defect detection',
      'Automated defect severity scoring pipeline',
      'Local Llama LLM reasoning with zero cloud dependency'
    ],
    link: 'https://github.com/anshpandey7/DefectSense-Edge'
  }
];

export const BEND_PRESETS = {
  liquid: {
    lensWidth: 0.74,
    lensHeight: 1.18,
    tilt: 62,
    roundness: 1,
    bend: 0.3,
    reach: 0.36,
    curl: 'twist',
    dispersion: 0.38,
    liquid: 0,
    followCursor: false
  },
  ribbon: {
    lensWidth: 0.8,
    lensHeight: 0.8,
    tilt: 0,
    roundness: 1,
    bend: 0.3,
    reach: 0.34,
    curl: 'twist',
    dispersion: 0.35,
    liquid: 0,
    followCursor: false
  },
  vortex: {
    lensWidth: 0.7,
    lensHeight: 0.95,
    tilt: 30,
    roundness: 1,
    bend: 0.42,
    reach: 0.3,
    curl: 'twist',
    dispersion: 0.45,
    liquid: 0,
    followCursor: false
  },
  arch: {
    lensWidth: 0.8,
    lensHeight: 0.8,
    tilt: 0,
    roundness: 1,
    bend: 0.28,
    reach: 0.36,
    curl: 'rise',
    dispersion: 0.35,
    liquid: 0,
    followCursor: false
  }
};

const TAPS = 12;
const PIXEL_BUDGET = 4.5e6;
const INTRO_DURATION = { rise: 1.8, bloom: 1.4, spin: 2.0, deal: 1.3, fade: 0.35 };

const CARD_TEX_W = 960;
const CARD_TEX_H = 820;

const wrap = (value, size) => ((((value + size / 2) % size) + size) % size) - size / 2;
const clamp01 = (value) => Math.min(Math.max(value, 0), 1);
const easeOut = (value) => 1 - Math.pow(1 - clamp01(value), 3);
const easeOutQuint = (value) => 1 - Math.pow(1 - clamp01(value), 5);
const easeInOut = (value) => {
  const t = clamp01(value);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

/** Wrap text onto lines respecting maxWidth */
function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/** Render an editorial project text card into a high-DPI HTML5 canvas texture */
function renderCardCanvas(item) {
  const canvas = document.createElement('canvas');
  canvas.width = CARD_TEX_W;
  canvas.height = CARD_TEX_H;
  const ctx = canvas.getContext('2d');

  // Crisp subtle paper surface
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);

  // Subtle horizontal brushed-editorial grain (ultra-faint)
  ctx.fillStyle = 'rgba(0, 0, 0, 0.008)';
  for (let y = 0; y < CARD_TEX_H; y += 6) {
    ctx.fillRect(0, y, CARD_TEX_W, 1);
  }

  // Crisp outer 1px border (2px in hi-DPI texture space)
  ctx.strokeStyle = '#D4D4D4';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, CARD_TEX_W - 3, CARD_TEX_H - 3);

  const padX = 64;
  const padTop = 64;
  const padBottom = 60;
  const innerW = CARD_TEX_W - padX * 2;

  // Top row: "01 / MACHINE LEARNING"
  const accent = '#9B1C2E';
  const eyebrow = `${item.index || '01'} / ${(item.category || 'PROJECT').toUpperCase()}`;
  ctx.fillStyle = accent;
  ctx.font = '600 22px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText(eyebrow, padX, padTop);

  // Top-right diagonal arrow ↗
  ctx.save();
  ctx.strokeStyle = '#262626';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'square';
  ctx.lineJoin = 'miter';
  const ax = CARD_TEX_W - padX - 20;
  const ay = padTop + 2;
  ctx.beginPath();
  ctx.moveTo(ax, ay + 18);
  ctx.lineTo(ax + 18, ay);
  ctx.moveTo(ax + 4, ay);
  ctx.lineTo(ax + 18, ay);
  ctx.lineTo(ax + 18, ay + 14);
  ctx.stroke();
  ctx.restore();

  // Serif Display Title
  ctx.fillStyle = '#121212';
  const titleFont = '400 66px "Newsreader", Georgia, "Times New Roman", serif';
  ctx.font = titleFont;
  const titleLines = wrapText(ctx, item.title || '', innerW);
  let y = padTop + 66;
  const titleLineH = 74;
  for (const line of titleLines.slice(0, 2)) {
    ctx.fillText(line, padX, y);
    y += titleLineH;
  }

  // Description Paragraph
  y += 28;
  ctx.fillStyle = '#3A3A3D';
  ctx.font = '400 27px "Plus Jakarta Sans", Inter, system-ui, sans-serif';
  const descLines = wrapText(ctx, item.description || '', innerW);
  const descLineH = 42;
  for (const line of descLines.slice(0, 6)) {
    ctx.fillText(line, padX, y);
    y += descLineH;
  }

  // Tech Stack Tags (monospace, muted)
  y += 26;
  ctx.fillStyle = '#737373';
  ctx.font = '500 20px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  const tagText = item.tags || (item.tools || []).join(' · ');
  const tagLines = wrapText(ctx, tagText, innerW);
  for (const line of tagLines.slice(0, 2)) {
    ctx.fillText(line, padX, y);
    y += 32;
  }

  // Subtle hairline above footer link
  const footerLineY = CARD_TEX_H - padBottom - 70;
  ctx.fillStyle = '#EFEFEF';
  ctx.fillRect(padX, footerLineY, innerW, 2);

  // Bottom-left: "View on GitHub ↗"
  const linkY = CARD_TEX_H - padBottom - 30;
  ctx.fillStyle = accent;
  ctx.font = '600 25px "Plus Jakarta Sans", Inter, system-ui, sans-serif';
  ctx.textBaseline = 'top';
  const ctaText = 'View on GitHub';
  ctx.fillText(ctaText, padX, linkY);
  const ctaW = ctx.measureText(ctaText).width;

  // Mini arrow next to "View on GitHub"
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.lineCap = 'square';
  ctx.lineJoin = 'miter';
  const lax = padX + ctaW + 12;
  const lay = linkY + 4;
  ctx.beginPath();
  ctx.moveTo(lax, lay + 15);
  ctx.lineTo(lax + 15, lay);
  ctx.moveTo(lax + 4, lay);
  ctx.lineTo(lax + 15, lay);
  ctx.lineTo(lax + 15, lay + 11);
  ctx.stroke();
  ctx.restore();

  return canvas;
}

const cardVertex = `#version 300 es
in vec3 position;
in vec2 uv;
uniform vec4 uRect;
uniform vec2 uResolution;
out vec2 vUv;
out vec2 vLocal;
void main() {
  vUv = uv;
  vLocal = vec2(position.x, -position.y) * uRect.zw;
  vec2 px = uRect.xy + vLocal;
  gl_Position = vec4(px.x / uResolution.x * 2.0 - 1.0, 1.0 - px.y / uResolution.y * 2.0, 0.0, 1.0);
}
`;

const cardFragment = `#version 300 es
precision highp float;
uniform sampler2D tMap;
uniform vec2 uSize;
uniform vec2 uImage;
uniform float uRadius;
uniform float uAlpha;
uniform float uReady;
uniform float uDpr;
uniform vec3 uPlaceholder;
in vec2 vUv;
in vec2 vLocal;
out vec4 fragColor;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  float sd = roundedBox(vLocal, uSize * 0.5, min(uRadius, min(uSize.x, uSize.y) * 0.5));
  float mask = clamp(0.5 - sd * uDpr, 0.0, 1.0);
  vec2 local = vLocal / uSize + 0.5;
  vec2 uv = vec2(local.x, 1.0 - local.y);
  vec3 image = texture(tMap, uv).rgb;
  vec3 color = mix(uPlaceholder, image, uReady);
  float alpha = mask * uAlpha;
  fragColor = vec4(color * alpha, alpha);
}
`;

const lensVertex = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const lensFragment = `#version 300 es
precision highp float;
uniform sampler2D tScene;
uniform vec2 uResolution;
uniform float uDpr;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uAngle;
uniform float uExponent;
uniform float uInner;
uniform float uOuter;
uniform float uFlow;
uniform float uCurl;
uniform float uDispersion;
uniform float uStrength;
uniform float uSceneAlpha;
out vec4 fragColor;

void main() {
  vec2 frag = gl_FragCoord.xy / uDpr;
  vec2 uv = frag / uResolution;
  vec2 rel = frag - vec2(uCenter.x, uResolution.y - uCenter.y);
  float ca = cos(uAngle);
  float sa = sin(uAngle);
  vec2 local = vec2(ca * rel.x + sa * rel.y, -sa * rel.x + ca * rel.y);
  vec2 k = max(abs(local) / uHalf, vec2(1e-5));
  float nd = pow(pow(k.x, uExponent) + pow(k.y, uExponent), 1.0 / uExponent);
  vec2 grad = pow(k, vec2(uExponent - 1.0)) * sign(local) / uHalf * pow(nd, 1.0 - uExponent);
  float glen = max(length(grad), 1e-6);
  float edge = (nd - 1.0) / glen;
  vec2 outward = grad / glen;
  vec2 normal = vec2(ca * outward.x - sa * outward.y, sa * outward.x + ca * outward.y);
  vec2 along = vec2(-normal.y, normal.x);

  float t = clamp((edge + uInner) / (uInner + uOuter), 0.0, 1.0);
  float ramp = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float slope = 16.0 * t * t * (1.0 - t) * (1.0 - t);
  float reachX = rel.x / (uResolution.x * 0.5);
  float side = smoothstep(0.02, 0.3, abs(reachX)) * (uCurl == 0.0 ? sign(reachX) : uCurl);
  float lift = ramp * side * uFlow * uStrength;
  vec2 swirl = along * along.y * side * slope * uFlow * uStrength * 0.35;
  vec2 drift = vec2(0.0, -lift) - swirl;
  vec2 shifted = uv + drift / uResolution;

  vec2 texels = uResolution * uDpr;
  vec2 gx = dFdx(shifted);
  vec2 gy = dFdy(shifted);
  gx *= min(1.0, 3.0 / max(length(gx * texels), 1e-4));
  gy *= min(1.0, 3.0 / max(length(gy * texels), 1e-4));

  vec4 color = textureGrad(tScene, shifted, gx, gy);
  vec2 spread = vec2(0.0, side * slope * uFlow * uStrength) / uResolution * uDispersion;
  float spreadPx = length(spread * texels);
  if (color.a > 0.002 && spreadPx > 0.25) {
    vec3 base = color.rgb / color.a;
    vec3 sumColor = vec3(0.0);
    vec3 sumWeight = vec3(0.0);
    for (int i = 0; i < ${TAPS}; i++) {
      float s = (float(i) + 0.5) / float(${TAPS});
      vec4 c = textureGrad(tScene, shifted + spread * (s - 0.5), gx, gy);
      vec3 w = max(1.0 - abs(vec3(s) - vec3(0.15, 0.5, 0.85)) * 2.6, 0.0) * c.a;
      sumColor += c.rgb * (w / max(c.a, 0.002));
      sumWeight += w;
    }
    vec3 split = mix(base, sumColor / max(sumWeight, vec3(1e-4)), clamp(sumWeight * 2.0, 0.0, 1.0));
    color.rgb = mix(color.rgb, clamp(split, 0.0, 1.0) * color.a, smoothstep(0.25, 1.5, spreadPx));
  }

  fragColor = color * uSceneAlpha;
}
`;

export function initFlexCarousel(container, options = {}) {
  if (!container) return null;

  const items = options.items && options.items.length ? options.items : DEFAULT_ITEMS;
  const presetKey = options.preset || 'liquid';
  const base = BEND_PRESETS[presetKey] || BEND_PRESETS.liquid;
  const pick = (val, key) => (val !== undefined && val !== null ? val : base[key]);

  const settings = {
    intro: options.intro || 'rise',
    cardHeight: options.cardHeight !== undefined ? options.cardHeight : 0.72,
    gap: options.gap !== undefined ? options.gap : 22,
    radius: options.radius !== undefined ? options.radius : 0,
    lensWidth: pick(options.lensWidth, 'lensWidth'),
    lensHeight: pick(options.lensHeight, 'lensHeight'),
    tilt: pick(options.tilt, 'tilt'),
    roundness: pick(options.roundness, 'roundness'),
    bend: pick(options.bend, 'bend'),
    reach: pick(options.reach, 'reach'),
    curl: pick(options.curl, 'curl'),
    dispersion: pick(options.dispersion, 'dispersion'),
    liquid: pick(options.liquid, 'liquid'),
    followCursor: pick(options.followCursor, 'followCursor'),
    squeeze: options.squeeze !== undefined ? options.squeeze : 0.14,
    focusOnClick: options.focusOnClick !== undefined ? options.focusOnClick : false,
    autoplay: options.autoplay !== undefined ? options.autoplay : false,
    interval: options.interval || 5,
    captureWheel: options.captureWheel !== undefined ? options.captureWheel : false,
    captions: options.captions !== undefined ? options.captions : true
  };

  container.className = `flex-carousel ${options.className || ''}`.trim();
  container.setAttribute('role', 'region');
  container.setAttribute('aria-roledescription', 'carousel');
  container.setAttribute('aria-label', 'Featured projects carousel');
  container.setAttribute('tabIndex', '0');

  // Caption UI DOM
  let captionEl = null;
  let reel1El = null;
  let reel2El = null;
  let repoLinkEl = null;
  let liveEl = null;

  if (settings.captions) {
    captionEl = document.createElement('div');
    captionEl.className = 'flex-carousel__caption';

    captionEl.innerHTML = `
      <span class="flex-carousel__count">
        <span class="flex-carousel__digits">
          <span class="flex-carousel__digit"><span class="flex-carousel__reel reel-1"></span></span>
          <span class="flex-carousel__digit"><span class="flex-carousel__reel reel-2"></span></span>
        </span>
        <span class="flex-carousel__slash">/</span>
        <span>${String(items.length).padStart(2, '0')}</span>
      </span>
      <span class="flex-carousel__sep" aria-hidden="true"></span>
      <span class="flex-carousel__hint">Drag to explore</span>
      <span class="flex-carousel__sep" aria-hidden="true"></span>
      <a class="flex-carousel__repo-link" href="#" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
    `;

    const makeDigits = () => '0123456789'.split('').map(n => `<span>${n}</span>`).join('');
    captionEl.querySelector('.reel-1').innerHTML = makeDigits();
    captionEl.querySelector('.reel-2').innerHTML = makeDigits();

    reel1El = captionEl.querySelector('.reel-1');
    reel2El = captionEl.querySelector('.reel-2');
    repoLinkEl = captionEl.querySelector('.flex-carousel__repo-link');

    container.appendChild(captionEl);

    liveEl = document.createElement('div');
    liveEl.className = 'flex-carousel__live';
    liveEl.setAttribute('aria-live', 'polite');
    liveEl.setAttribute('aria-atomic', 'true');
    container.appendChild(liveEl);
  }

  function updateCaptionUI(index) {
    if (!settings.captions || !captionEl) return;
    const current = items[index] || items[0];
    if (!current) return;

    const valStr = String(index + 1).padStart(2, '0');
    if (reel1El) reel1El.style.transform = `translateY(${-Number(valStr[0]) * 10}%)`;
    if (reel2El) reel2El.style.transform = `translateY(${-Number(valStr[1]) * 10}%)`;

    if (repoLinkEl) {
      repoLinkEl.href = current.link || '#';
      repoLinkEl.title = `Open ${current.title} on GitHub`;
    }

    if (liveEl) {
      liveEl.innerText = `${current.title}, ${index + 1} of ${items.length}`;
    }
  }

  const renderer = new Renderer({
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false
  });
  const gl = renderer.gl;
  if (!renderer.isWebgl2) {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return null;
  }
  gl.clearColor(0, 0, 0, 0);
  const canvas = gl.canvas;
  canvas.style.display = 'block';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.setAttribute('aria-hidden', 'true');
  container.prepend(canvas);

  const cardProgram = new Program(gl, {
    vertex: cardVertex,
    fragment: cardFragment,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tMap: { value: new Texture(gl) },
      uRect: { value: [0, 0, 1, 1] },
      uResolution: { value: [1, 1] },
      uSize: { value: [1, 1] },
      uImage: { value: [CARD_TEX_W, CARD_TEX_H] },
      uRadius: { value: settings.radius },
      uAlpha: { value: 1 },
      uReady: { value: 1 },
      uDpr: { value: 1 },
      uPlaceholder: { value: [0.97, 0.97, 0.97] }
    }
  });
  cardProgram.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const cardMesh = new Mesh(gl, { geometry: new Plane(gl), program: cardProgram });

  const target = new RenderTarget(gl, {
    width: 2,
    height: 2,
    depth: false,
    minFilter: gl.LINEAR_MIPMAP_LINEAR,
    magFilter: gl.LINEAR
  });

  const lensUniforms = {
    tScene: { value: target.texture },
    uResolution: { value: [1, 1] },
    uDpr: { value: 1 },
    uCenter: { value: [0, 0] },
    uHalf: { value: [1, 1] },
    uAngle: { value: 0 },
    uExponent: { value: 2 },
    uInner: { value: 60 },
    uOuter: { value: 80 },
    uFlow: { value: 0 },
    uCurl: { value: 0 },
    uDispersion: { value: 0 },
    uStrength: { value: 0 },
    uSceneAlpha: { value: 0 }
  };
  const lensMesh = new Mesh(gl, {
    geometry: new Triangle(gl),
    program: new Program(gl, {
      vertex: lensVertex,
      fragment: lensFragment,
      uniforms: lensUniforms,
      depthTest: false,
      depthWrite: false
    })
  });

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const anisotropy = renderer.getExtension('EXT_texture_filter_anisotropic') ? 8 : 0;

  let slots = [];
  let width = 1;
  let height = 1;
  let pos = 0;
  let vel = 0;
  let goal = 0;
  let mode = 'spring';
  let wheelAt = 0;
  let raf = 0;
  let last = performance.now();
  let visible = true;
  let alive = true;
  let dirty = true;
  let activeIndex = -1;
  let interactedAt = -Infinity;
  let autoplayAt = performance.now();
  let hasFocus = false;
  let deform = 0;
  let deformVel = 0;
  let layout = null;
  let resnap = false;
  let hover = '';
  let energy = 0;
  let lastPos = 0;
  const lens = { x: 0, y: 0, vx: 0, vy: 0, ready: false };
  const pointer = {
    x: 0,
    y: 0,
    over: false,
    down: false,
    id: -1,
    startX: 0,
    startY: 0,
    startPos: 0,
    dragging: false,
    touch: false,
    samples: []
  };
  const introState = { kind: 'none', t: 0, running: false, done: false, readyAt: 0 };
  let instances = [];

  const createCardSlot = (item, index) => {
    const cardCanvas = renderCardCanvas(item);
    const texture = new Texture(gl, {
      image: cardCanvas,
      generateMipmaps: true,
      minFilter: gl.LINEAR_MIPMAP_LINEAR,
      magFilter: gl.LINEAR,
      anisotropy
    });
    const slot = {
      item,
      index,
      texture,
      aspect: CARD_TEX_W / CARD_TEX_H,
      loaded: true,
      failed: false,
      ready: 1,
      color: [0.98, 0.98, 0.98],
      image: [CARD_TEX_W, CARD_TEX_H],
      rerender: () => {
        const updated = renderCardCanvas(item);
        texture.image = updated;
        texture.needsUpdate = true;
      },
      dispose: () => {
        gl.deleteTexture(texture.texture);
      }
    };
    return slot;
  };

  const setItems = (next) => {
    slots.forEach(slot => slot.dispose());
    slots = next.map(createCardSlot);
    activeIndex = -1;
    layout = null;
    resnap = true;
    introState.readyAt = performance.now();
    dirty = true;
    start();
  };

  const metrics = (s) => {
    const isNarrow = width < 640;
    const maxCardHByW = (width * (isNarrow ? 0.84 : 0.42)) / (CARD_TEX_W / CARD_TEX_H);
    const cardH = Math.max(200, Math.min(s.cardHeight * height, maxCardHByW));
    const widths = slots.map(slot => slot.aspect * cardH);
    const centers = [];
    let cursor = 0;
    for (let i = 0; i < widths.length; i++) {
      centers.push(cursor + widths[i] / 2);
      cursor += widths[i] + s.gap;
    }
    return { cardH, widths, centers, gap: s.gap, loop: Math.max(cursor, 1) };
  };

  const nearest = (m, at) => {
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < m.centers.length; i++) {
      const dist = Math.abs(wrap(m.centers[i] - at, m.loop));
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    return best;
  };

  const snapPoint = (m, at) => {
    const i = nearest(m, at);
    return at + wrap(m.centers[i] - at, m.loop);
  };

  const remap = (from, to, at) => {
    const i = nearest(from, at);
    const offset = wrap(at - from.centers[i], from.loop);
    const cycles = Math.round((at - offset - from.centers[i]) / from.loop);
    return cycles * to.loop + to.centers[i] + offset * (to.widths[i] / from.widths[i]);
  };

  const step = (m, delta) => {
    let at = snapPoint(m, goal);
    let index = nearest(m, at);
    const n = m.centers.length;
    for (let k = 0; k < Math.abs(delta); k++) {
      const next = (index + (delta > 0 ? 1 : n - 1)) % n;
      const distance =
        delta > 0
          ? m.widths[index] / 2 + m.gap + m.widths[next] / 2
          : -(m.widths[next] / 2 + m.gap + m.widths[index] / 2);
      at += distance;
      index = next;
    }
    goal = at;
    mode = 'spring';
    dirty = true;
    start();
  };

  const goTo = (m, index) => {
    const i = ((index % m.centers.length) + m.centers.length) % m.centers.length;
    goal = goal + wrap(m.centers[i] - goal, m.loop);
    mode = 'spring';
    dirty = true;
    start();
  };

  const skipIntro = () => {
    if (introState.running) introState.t = 1;
  };

  const introEffects = () => {
    const t = introState.running ? introState.t : introState.done ? 1 : 0;
    const e = { sceneAlpha: 1, strength: 1, card: null };
    if (!introState.done && !introState.running) {
      e.sceneAlpha = 0;
      e.strength = 0;
      return e;
    }
    if (t >= 1) return e;
    const kind = introState.kind;
    if (kind === 'rise') {
      e.strength = easeInOut((t - 0.3) / 0.65);
      e.card = rel => {
        const delay = Math.min(Math.abs(rel) / (width * 0.6), 1) * 0.28;
        const local = clamp01((t - delay) / 0.62);
        return {
          alpha: clamp01(local * 4),
          x: 0,
          y: (1 - easeOutQuint(local)) * height * 0.5,
          scale: 0.65 + 0.35 * easeInOut((local - 0.15) / 0.85)
        };
      };
    } else if (kind === 'bloom') {
      e.strength = easeInOut((t - 0.2) / 0.8);
      e.card = rel => {
        const delay = Math.min(Math.abs(rel) / (width * 0.6), 1) * 0.25;
        const local = easeOut((t - delay) / 0.55);
        return { alpha: local, x: 0, y: 0, scale: 0.92 + 0.08 * local };
      };
    } else {
      e.sceneAlpha = easeOut(t);
      e.strength = easeOut(t);
    }
    return e;
  };

  const beginIntro = (s) => {
    const kind = reducedMotion && s.intro !== 'none' ? 'fade' : s.intro;
    introState.kind = INTRO_DURATION[kind] ? kind : 'none';
    introState.running = introState.kind !== 'none';
    introState.done = !introState.running;
    introState.t = 0;
  };

  const resize = () => {
    width = Math.max(1, container.clientWidth);
    height = Math.max(1, container.clientHeight);
    renderer.dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(PIXEL_BUDGET / (width * height)));
    renderer.setSize(width, height);
    target.setSize(Math.max(2, Math.round(width * renderer.dpr)), Math.max(2, Math.round(height * renderer.dpr)));
    lensUniforms.tScene.value = target.texture;
    dirty = true;
    start();
  };

  const frame = (now) => {
    raf = 0;
    if (!alive) return;
    const s = settings;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    if (!s || !slots.length) {
      if (visible) raf = requestAnimationFrame(frame);
      return;
    }

    const m = metrics(s);
    const n = slots.length;
    let animating = false;

    if (resnap) {
      goal = snapPoint(m, goal);
      pos = goal;
      vel = 0;
      resnap = false;
    } else if (layout && layout.loop !== m.loop) {
      pos = remap(layout, m, pos);
      goal = remap(layout, m, goal);
      pointer.startPos = pos + (pointer.x - pointer.startX);
      animating = true;
    }
    layout = m;

    if (!introState.running && !introState.done) {
      goal = snapPoint(m, goal);
      pos = goal;
      beginIntro(s);
    }
    if (introState.running) {
      introState.t = Math.min(1, introState.t + dt / (INTRO_DURATION[introState.kind] || 1));
      if (introState.t >= 1) {
        introState.running = false;
        introState.done = true;
      }
      animating = true;
    }

    if (mode === 'wheel' && now - wheelAt > 150) {
      goal = snapPoint(m, goal);
      mode = 'spring';
    }
    if (!pointer.dragging) {
      const stiffness = mode === 'wheel' ? 80 : 55;
      const damping = 2 * Math.sqrt(stiffness);
      const steps = Math.ceil(dt / (1 / 240));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        const acc = stiffness * (goal - pos) - damping * vel;
        vel += acc * h;
        pos += vel * h;
      }
      if (Math.abs(goal - pos) < 0.05 && Math.abs(vel) < 0.5) {
        pos = goal;
        vel = 0;
      } else {
        animating = true;
      }
    } else {
      animating = true;
    }

    if (Math.abs(pos) > m.loop * 8) {
      const shift = Math.round(pos / m.loop) * m.loop;
      pos -= shift;
      goal -= shift;
      pointer.startPos -= shift;
    }

    const current = nearest(m, pos);
    if (current !== activeIndex) {
      activeIndex = current;
      updateCaptionUI(activeIndex);
      options.onChange?.(current, items[current]);
    }

    if (
      s.autoplay &&
      !reducedMotion &&
      introState.done &&
      !pointer.over &&
      !pointer.down &&
      !hasFocus &&
      mode === 'spring' &&
      Math.abs(goal - pos) < 1 &&
      now - interactedAt > 3000 &&
      now - autoplayAt > s.interval * 1000
    ) {
      autoplayAt = now;
      step(m, 1);
    }
    if (s.autoplay && !reducedMotion) animating = true;

    const travel = Math.abs(pos - lastPos) / dt;
    lastPos = pos;
    const energyTarget = reducedMotion ? 0 : Math.min(travel / 2600, 1);
    energy += (energyTarget - energy) * (1 - Math.exp(-dt / (energyTarget > energy ? 0.07 : 0.35)));
    if (energy > 0.001) animating = true;

    const effects = introEffects();

    const homeX = width / 2;
    const homeY = (height - 46) / 2;
    const follow = s.followCursor && pointer.over && !pointer.dragging && !pointer.touch;
    const aimX = follow ? pointer.x : homeX;
    const aimY = follow ? pointer.y : homeY;
    if (!lens.ready) {
      lens.x = homeX;
      lens.y = homeY;
      lens.ready = true;
    }
    const lensK = 110;
    const lensC = 2 * Math.sqrt(lensK) * 0.8;
    lens.vx += (lensK * (aimX - lens.x) - lensC * lens.vx) * dt;
    lens.vy += (lensK * (aimY - lens.y) - lensC * lens.vy) * dt;
    lens.x += lens.vx * dt;
    lens.y += lens.vy * dt;
    if (Math.abs(aimX - lens.x) + Math.abs(aimY - lens.y) > 0.2 || Math.abs(lens.vx) + Math.abs(lens.vy) > 0.5)
      animating = true;

    const cardH = m.cardH;
    const halfW = (s.lensWidth * width) / 2;
    const halfH = (s.lensHeight * width) / 2;

    const waiting = !introState.done;
    if (dirty || animating || pointer.dragging) {
      dirty = false;
      instances = [];
      const dpr = renderer.dpr;
      cardProgram.uniforms.uResolution.value = [width, height];
      cardProgram.uniforms.uDpr.value = dpr;
      cardProgram.uniforms.uRadius.value = s.radius;
      const shrink = 1 - clamp01(s.squeeze) * energy;
      const draws = [];
      for (let i = 0; i < n; i++) {
        const w = m.widths[i];
        const baseRel = wrap(m.centers[i] - pos, m.loop);
        for (let k = -3; k <= 3; k++) {
          const rel = baseRel + k * m.loop;
          if (Math.abs(rel) - w / 2 > width + 60) continue;
          const fx = effects.card ? effects.card(rel) : null;
          const x = homeX + rel + (fx ? fx.x : 0);
          const scale = shrink * (fx ? fx.scale : 1);
          const alpha = fx ? fx.alpha : 1;
          const cw = w * scale;
          if (alpha <= 0.001 || x + cw / 2 < -60 || x - cw / 2 > width + 60) continue;
          draws.push({ i, rel, x, y: homeY + (fx ? fx.y : 0), cw, ch: cardH * scale, alpha });
        }
      }
      draws.sort((a, b) => Math.abs(b.rel) - Math.abs(a.rel));
      let first = true;
      for (const draw of draws) {
        const slot = slots[draw.i];
        cardProgram.uniforms.tMap.value = slot.texture;
        cardProgram.uniforms.uRect.value = [draw.x, draw.y, draw.cw, draw.ch];
        cardProgram.uniforms.uSize.value = [draw.cw, draw.ch];
        cardProgram.uniforms.uImage.value = slot.image;
        cardProgram.uniforms.uAlpha.value = draw.alpha;
        cardProgram.uniforms.uReady.value = slot.ready;
        cardProgram.uniforms.uPlaceholder.value = slot.color;
        renderer.render({ scene: cardMesh, target, clear: first });
        first = false;
        instances.push({
          index: draw.i,
          x0: draw.x - draw.cw / 2,
          x1: draw.x + draw.cw / 2,
          y0: draw.y - draw.ch / 2,
          y1: draw.y + draw.ch / 2
        });
      }
      if (first) {
        renderer.bindFramebuffer(target);
        gl.viewport(0, 0, target.width, target.height);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      renderer.bindFramebuffer();
      target.texture.bind();
      gl.generateMipmap(gl.TEXTURE_2D);

      lensUniforms.uResolution.value = [width, height];
      lensUniforms.uDpr.value = dpr;
      lensUniforms.uCenter.value = [lens.x, lens.y];
      lensUniforms.uHalf.value = [Math.max(halfW, 1), Math.max(halfH, 1)];
      lensUniforms.uAngle.value = (s.tilt * Math.PI) / 180;
      lensUniforms.uExponent.value = 2 + Math.pow(1 - clamp01(s.roundness), 1.5) * 10;
      const spanW = Math.max(halfW, 1);
      const spanH = Math.max(halfH, 1);
      const inner = Math.max(4, s.reach * (spanW + spanH) * 0.5);
      lensUniforms.uInner.value = inner;
      lensUniforms.uOuter.value = inner * 1.6;
      lensUniforms.uFlow.value = s.bend * (spanW + spanH) * 0.45;
      lensUniforms.uCurl.value = s.curl === 'rise' ? 1 : s.curl === 'fall' ? -1 : 0;
      lensUniforms.uDispersion.value = s.dispersion * 0.12;
      lensUniforms.uStrength.value = effects.strength;
      lensUniforms.uSceneAlpha.value = effects.sceneAlpha;
      renderer.render({ scene: lensMesh });
    }

    let nextHover = '';
    if (pointer.over && !pointer.dragging && introState.done) {
      const hit = instances.find(
        inst => pointer.x >= inst.x0 && pointer.x <= inst.x1 && pointer.y >= inst.y0 && pointer.y <= inst.y1
      );
      if (hit) nextHover = 'open';
    }
    if (nextHover !== hover) {
      hover = nextHover;
      if (hover) container.setAttribute('data-hover', hover);
      else container.removeAttribute('data-hover');
    }

    if (visible && (animating || waiting || dirty || pointer.down)) raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (raf || !visible || !alive) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const localPoint = (e) => {
    const rect = container.getBoundingClientRect();
    return [e.clientX - rect.left, e.clientY - rect.top];
  };

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button > 0) return;
    skipIntro();
    const [x, y] = localPoint(e);
    pointer.down = true;
    pointer.id = e.pointerId;
    pointer.touch = e.pointerType === 'touch';
    pointer.startX = x;
    pointer.startY = y;
    pointer.x = x;
    pointer.y = y;
    pointer.startPos = pos;
    pointer.dragging = false;
    pointer.samples = [{ x, t: performance.now() }];
    interactedAt = performance.now();
    if (Math.abs(vel) > 40) {
      goal = pos;
      vel = 0;
    }
    dirty = true;
    start();
  };

  const onPointerMove = (e) => {
    const [x, y] = localPoint(e);
    pointer.x = x;
    pointer.y = y;
    pointer.over = true;
    if (pointer.down && e.pointerId === pointer.id) {
      const dx = x - pointer.startX;
      const dy = y - pointer.startY;
      const slop = pointer.touch ? 10 : 5;
      if (!pointer.dragging) {
        if (pointer.touch && Math.abs(dy) > slop && Math.abs(dy) > Math.abs(dx)) {
          pointer.down = false;
          return;
        }
        if (Math.abs(dx) > slop) {
          pointer.dragging = true;
          pointer.startX = x;
          pointer.startPos = pos;
          try {
            container.setPointerCapture(e.pointerId);
          } catch {
            pointer.dragging = true;
          }
          container.setAttribute('data-dragging', '');
        }
      }
      if (pointer.dragging) {
        pos = pointer.startPos - (x - pointer.startX);
        goal = pos;
        vel = 0;
        const now = performance.now();
        pointer.samples.push({ x, t: now });
        while (pointer.samples.length > 2 && now - pointer.samples[0].t > 100) pointer.samples.shift();
      }
    }
    dirty = true;
    start();
  };

  const onPointerUp = (e) => {
    if (!pointer.down || e.pointerId !== pointer.id) return;
    pointer.down = false;
    container.removeAttribute('data-dragging');
    const s = settings;
    if (!s) return;
    const m = metrics(s);
    interactedAt = performance.now();
    if (pointer.dragging) {
      pointer.dragging = false;
      const now = performance.now();
      const first = pointer.samples[0];
      const lastSample = pointer.samples[pointer.samples.length - 1];
      let velocity = 0;
      if (first && lastSample && lastSample.t > first.t && now - lastSample.t < 70) {
        velocity = -((lastSample.x - first.x) / (lastSample.t - first.t)) * 1000;
      }
      vel = velocity;
      const landing = snapPoint(m, pos + velocity * 0.32);
      goal = landing;
      if (Math.abs(velocity) > 400 && Math.abs(landing - pos) < 1) step(m, velocity > 0 ? 1 : -1);
      mode = 'spring';
      start();
      return;
    }
    const [x, y] = localPoint(e);
    const hit = instances.find(inst => x >= inst.x0 && x <= inst.x1 && y >= inst.y0 && y <= inst.y1);
    if (!hit) return;

    const item = items[hit.index];
    const relX = (x - hit.x0) / Math.max(1, hit.x1 - hit.x0);
    const relY = (y - hit.y0) / Math.max(1, hit.y1 - hit.y0);

    // Direct click on "View on GitHub ↗" bottom-left area or top-right "↗" arrow
    const isGitHubClick =
      (relY > 0.80 && relX < 0.45) || (relY < 0.16 && relX > 0.84);

    if (hit.index === activeIndex && Math.abs(goal - pos) < 4) {
      if (isGitHubClick && item?.link) {
        window.open(item.link, '_blank', 'noopener,noreferrer');
      } else {
        options.onSelect?.(hit.index, item);
      }
    } else {
      const rel = (hit.x0 + hit.x1) / 2 - width / 2;
      goal = snapPoint(m, pos + rel);
      mode = 'spring';
      start();
    }
  };

  const onPointerLeave = () => {
    pointer.over = false;
    dirty = true;
    start();
  };

  const onPointerCancel = () => {
    pointer.down = false;
    pointer.dragging = false;
    container.removeAttribute('data-dragging');
    goal = snapPoint(metrics(settings), pos);
    mode = 'spring';
    start();
  };

  const onWheel = (e) => {
    const s = settings;
    if (!s || e.ctrlKey) return;
    let dx = e.deltaX;
    let dy = e.deltaY;
    if (e.shiftKey && Math.abs(dx) < Math.abs(dy)) {
      dx = dy;
      dy = 0;
    }
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? height : 1;
    const horizontal = Math.abs(dx) > Math.abs(dy);
    if (!horizontal && !s.captureWheel) return;
    e.preventDefault();
    skipIntro();
    interactedAt = performance.now();
    const delta = Math.max(-120, Math.min(120, (horizontal ? dx : dy) * unit));
    goal += delta * 1.25;
    mode = 'wheel';
    wheelAt = performance.now();
    start();
  };

  const onKeyDown = (e) => {
    const m = metrics(settings);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      skipIntro();
      interactedAt = performance.now();
      step(m, 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      skipIntro();
      interactedAt = performance.now();
      step(m, -1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(m, 0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(m, items.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      options.onSelect?.(activeIndex, items[activeIndex]);
    }
  };

  const onFocus = () => { hasFocus = true; };
  const onBlur = () => { hasFocus = false; };

  container.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  container.addEventListener('pointerleave', onPointerLeave);
  window.addEventListener('pointercancel', onPointerCancel);
  container.addEventListener('wheel', onWheel, { passive: false });
  container.addEventListener('keydown', onKeyDown);
  container.addEventListener('focus', onFocus);
  container.addEventListener('blur', onBlur);

  const ro = new ResizeObserver(resize);
  ro.observe(container);

  const io = new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting);
    if (visible) start();
  }, { threshold: 0.01 });
  io.observe(container);

  resize();
  setItems(items);

  // Re-render card textures once Google Fonts finish loading so Newsreader & JetBrains Mono render crisply
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!alive) return;
      slots.forEach(slot => slot.rerender());
      dirty = true;
      start();
    });
  }

  return {
    next: () => step(metrics(settings), 1),
    prev: () => step(metrics(settings), -1),
    goTo: (index) => goTo(metrics(settings), index),
    destroy: () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      slots.forEach(slot => slot.dispose());
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointercancel', onPointerCancel);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('keydown', onKeyDown);
      container.removeEventListener('focus', onFocus);
      container.removeEventListener('blur', onBlur);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  };
}

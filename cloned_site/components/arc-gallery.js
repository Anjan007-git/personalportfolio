/**
 * ArcGallery — Performance-tuned, finite WebGL2 Services carousel.
 * Fixes:
 *  - Exact Selected Work hover cursor style: white pill, dark ink "VIEW SERVICE" + arrow
 *  - Single RAF loop (no competing gsap.quickTo on every pointermove)
 *  - Cached paneRect on resize/scroll (zero layout thrashing inside pointermove)
 *  - Capture-phase wheel handling so homepage Lenis cannot skip past #services-arc
 *  - Gesture-tail lock so one wheel/trackpad gesture advances exactly 1 service
 *  - Natural scroll release at index 0 (up) and index 7 (down)
 *  - Exact selected-image Thomas Monavon-inspired lateral opening/closing transition
 *  - Full prefers-reduced-motion & touch-device support
 */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const TRANSITION_KEY = "anj_svc_transition";
const RETURN_KEY = "anj_svc_return";

const VERT = `#version 300 es
in vec2 aPos;
uniform vec2 uView;
uniform vec2 uCenter;
uniform vec2 uSize;
uniform float uBend;
uniform float uDist;
uniform float uReveal;
out vec2 vUv;
out float vBack;
void main() {
  vec2 p = uCenter + aPos * uSize + vec2(0.0, (1.0 - uReveal) * uSize.y * 0.22);
  float nx = p.x / (uView.x * 0.5);
  float g = exp(-pow(nx / 0.5, 2.0));
  float z = uBend * uDist * (0.2 * g - 0.1);
  float s = uDist / (uDist - z);
  gl_Position = vec4(p.x * s / (uView.x * 0.5), -p.y * s / (uView.y * 0.5), 0.0, 1.0);
  vUv = aPos + 0.5;
  vBack = clamp(-z / (uDist * 0.2), 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uText;
uniform sampler2D uPhoto;
uniform vec2 uSize;
uniform vec4 uImg;
uniform float uRadius;
uniform float uPhotoAspect;
uniform float uPar;
uniform float uSplit;
uniform float uReveal;
in vec2 vUv;
in float vBack;
out vec4 o;

vec2 photoUv(vec2 local) {
  float rect = uImg.z / uImg.w;
  vec2 fit = rect > uPhotoAspect ? vec2(1.0, uPhotoAspect / rect) : vec2(rect / uPhotoAspect, 1.0);
  fit /= 1.38;
  return (local - 0.5) * fit + 0.5 + vec2(uPar * (1.0 - fit.x) * 0.5, 0.0);
}

void main() {
  float edge = 1.0 - uReveal * 1.12;
  float shown = smoothstep(edge - 0.06, edge + 0.06, vUv.y);
  if (shown <= 0.0) discard;
  vec2 split = vec2(uSplit, 0.0);

  vec4 tc = texture(uText, vUv);
  vec4 text = tc;
  if (abs(uSplit) > 0.0006) {
    float tr = texture(uText, vUv + split).a;
    float tb = texture(uText, vUv - split).a;
    float fringeR = max(0.0, tr - tc.a) * 0.4;
    float fringeB = max(0.0, tb - tc.a) * 0.4;
    float a = clamp(tc.a + fringeR + fringeB, 0.0, 1.0);
    text = vec4(tc.rgb + vec3(0.91, 0.21, 0.23) * fringeR + vec3(0.18, 0.35, 0.85) * fringeB, a);
  }

  vec2 px = vUv * uSize;
  vec2 hs = uImg.zw * 0.5;
  vec2 q = abs(px - (uImg.xy + hs)) - hs + uRadius;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float inside = 1.0 - smoothstep(-0.75, 0.75, d);
  vec2 local = (px - uImg.xy) / uImg.zw;
  vec2 puv = photoUv(local);
  vec3 photo = vec3(
    texture(uPhoto, puv + split * 1.1).r,
    texture(uPhoto, puv).g,
    texture(uPhoto, puv - split * 1.1).b
  );

  photo = mix(photo, vec3(0.96, 0.96, 0.97), vBack * 0.14);
  vec4 fadedText = text * (1.0 - vBack * 0.26);

  float border = smoothstep(-1.5, -0.25, d) * inside;
  photo = mix(photo, photo * 0.92, border * 0.42);

  vec4 col = vec4(photo, 1.0) * inside + fadedText * (1.0 - inside);
  o = col * shown;
}`;

const DEFAULT_OPTIONS = {
  curve: 1,
  split: 1,
  parallax: 1,
  ratio: 1.48,
  accent: "#0a0a0a",
  ink: "rgba(10, 10, 10, 0.60)",
  titleWeight: 500,
  captionWeight: 400,
  radius: 10,
};

function getGsap() {
  return typeof window !== "undefined" && window.gsap ? window.gsap : null;
}

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      if (window.gsap) return resolve();
      const check = () => (window.gsap ? resolve() : setTimeout(check, 20));
      return check();
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = (e) => reject(e);
    document.head.appendChild(s);
  });
}

function makePlaceholderCanvas(w, h, top, ih, dpr) {
  const c = document.createElement("canvas");
  c.width = Math.max(2, Math.round(w * dpr));
  c.height = Math.max(2, Math.round(h * dpr));
  const g = c.getContext("2d");
  if (!g) return c;
  const grad = g.createLinearGradient(0, top * dpr, c.width, (top + ih) * dpr);
  grad.addColorStop(0, "#141417");
  grad.addColorStop(1, "#222227");
  g.fillStyle = grad;
  g.fillRect(0, 0, c.width, c.height);
  return c;
}

function removeTransitionOverlay() {
  document.querySelectorAll("[data-svc-transition-overlay]").forEach((n) => n.remove());
  const shell = document.getElementById("site-shell") || document.querySelector("main");
  if (shell && shell.__svcShifted) {
    shell.__svcShifted = false;
    const gsap = getGsap();
    if (gsap) gsap.set(shell, { clearProps: "transform,opacity" });
    else {
      shell.style.transform = "";
      shell.style.opacity = "";
    }
  }
}

let transitioning = false;

/**
 * Reliable, aspect-ratio-safe lateral shared-image transition using the exact clicked service image.
 */
function runOpenTransition(item, rect, activeIndex) {
  if (!item || !item.href || transitioning) return;
  transitioning = true;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const payload = {
    slug: item.slug,
    title: item.title,
    image: item.image,
    activeIndex,
    scrollY: window.scrollY,
    rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
    ts: Date.now(),
  };

  try {
    sessionStorage.setItem(TRANSITION_KEY, JSON.stringify(payload));
  } catch (_) {}

  if (reduced) {
    window.location.assign(item.href);
    return;
  }

  const gsap = getGsap();
  if (!gsap) {
    window.location.assign(item.href);
    return;
  }

  removeTransitionOverlay();

  // Preload exact image so there is zero blank frame or flash
  const overlay = document.createElement("div");
  overlay.setAttribute("data-svc-transition-overlay", "");
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:9999;pointer-events:all;overflow:hidden;background:transparent;";

  const backdrop = document.createElement("div");
  backdrop.style.cssText =
    "position:absolute;inset:0;background:#ffffff;transform:translate3d(100%,0,0);will-change:transform;";
  overlay.appendChild(backdrop);

  const imgWrap = document.createElement("div");
  imgWrap.style.cssText =
    `position:fixed;left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px;` +
    "border-radius:10px;overflow:hidden;background:#0f0f12;will-change:left,top,width,height,border-radius;";
  const img = document.createElement("img");
  img.src = item.image;
  img.alt = "";
  img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.06);will-change:transform;";
  imgWrap.appendChild(img);
  overlay.appendChild(imgWrap);
  document.body.appendChild(overlay);

  const shell = document.getElementById("site-shell") || document.querySelector("main");
  if (shell) shell.__svcShifted = true;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const targetW = Math.min(vw * 0.92, 1248);
  const targetH = Math.min(vh * 0.62, targetW * (9 / 16));
  const targetLeft = (vw - targetW) * 0.5;
  const targetTop = Math.max(96, (vh - targetH) * 0.56);

  const go = () => {
    const tl = gsap.timeline({
      defaults: { ease: "power4.inOut" },
      onComplete: () => {
        transitioning = false;
        window.location.assign(item.href);
      },
    });
    if (shell) {
      tl.to(shell, { x: -Math.min(96, vw * 0.08), opacity: 0.28, duration: 0.58, ease: "power3.inOut" }, 0);
    }
    tl.to(backdrop, { x: 0, duration: 0.56, ease: "power4.inOut" }, 0);
    tl.to(
      imgWrap,
      {
        left: targetLeft,
        top: targetTop,
        width: targetW,
        height: targetH,
        borderRadius: 12,
        duration: 0.62,
        ease: "power4.inOut",
      },
      0,
    );
    tl.to(img, { scale: 1.0, duration: 0.62, ease: "power4.inOut" }, 0);
  };

  if (img.complete && img.naturalWidth) {
    go();
  } else {
    const timer = setTimeout(go, 80);
    img.addEventListener("load", () => {
      clearTimeout(timer);
      go();
    }, { once: true });
    img.addEventListener("error", () => {
      clearTimeout(timer);
      go();
    }, { once: true });
  }
}

function consumeReturnState(gallery) {
  let ret = null;
  try {
    const raw = sessionStorage.getItem(RETURN_KEY);
    if (raw) {
      sessionStorage.removeItem(RETURN_KEY);
      const parsed = JSON.parse(raw);
      if (parsed && Date.now() - (parsed.ts || 0) < 10000) ret = parsed;
    }
  } catch (_) {}
  if (!ret) return;

  const idx = clamp(Number(ret.activeIndex) || 0, 0, gallery.maxIndex);
  gallery.setActiveImmediate(idx);

  const section = gallery.pane.closest("#services-arc");
  if (Number.isFinite(ret.scrollY) && ret.scrollY > 0) {
    window.scrollTo({ top: ret.scrollY, behavior: "auto" });
  } else if (section) {
    section.scrollIntoView({ behavior: "auto", block: "center" });
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gsap = getGsap();
  if (!reduced && gsap) {
    const shell = document.getElementById("site-shell") || document.querySelector("main");
    if (shell) {
      gsap.fromTo(
        shell,
        { x: -Math.min(56, window.innerWidth * 0.045), opacity: 0.72 },
        { x: 0, opacity: 1, duration: 0.52, ease: "power3.out", clearProps: "transform,opacity" },
      );
    }
  }
}

export class ArcGallery {
  constructor(pane, items, opts = {}) {
    this.pane = typeof pane === "string" ? document.querySelector(pane) : pane;
    this.items = (items || []).map((it) => ({
      slug: it.slug,
      image: it.image,
      title: it.title,
      caption: it.caption || it.subtitle || "",
      href: it.href || it.route || (it.slug ? `/services/${it.slug}` : undefined),
    }));
    this.opts = { ...DEFAULT_OPTIONS, ...opts };
    this.disposed = false;
    this.running = false;
    this.visible = true;
    this.born = Infinity;
    this.raf = 0;
    this.timer = 0;
    this.activeIndex = 0;
    this.pos = { x: 0 };
    this.bend = { x: 0, v: 0 };
    this.drag = { down: false, x: 0, t: 0, v: 0, moved: 0, id: -1 };
    // Smooth cursor state updated directly inside the single RAF loop
    this.ptr = { lx: 0, ly: 0, cx: 0, cy: 0, tx: 0, ty: 0, inside: false, on: 0, onGoal: 0 };
    this.hovered = -1;
    this.hits = [];
    this.size = { w: 0, h: 0, img: 0, top: 0, name: 0, cap: 0, wrap: 0 };
    this.gap = 28;
    this.W = 0;
    this.H = 0;
    this.dpr = 1;
    this.paneRect = null;
    this.wheelLock = false;
    this.wheelIdleTimer = 0;
    this.wheelUnlockTimer = 0;
    this.wheelAccum = 0;
    this.cleanups = [];
    this.isCoarse = window.matchMedia("(pointer: coarse)").matches;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  get maxIndex() {
    return Math.max(0, this.items.length - 1);
  }

  refreshRect() {
    if (this.pane) this.paneRect = this.pane.getBoundingClientRect();
  }

  setActiveImmediate(index) {
    const clamped = clamp(index, 0, this.maxIndex);
    this.activeIndex = clamped;
    this.pos.x = clamped;
    this.updateProgressUI();
    if (this._wake) this._wake();
  }

  goTo(index, duration = 0.62) {
    const clamped = clamp(index, 0, this.maxIndex);
    this.activeIndex = clamped;
    this.updateProgressUI();

    const gsap = getGsap();
    if (this.reduced || !gsap) {
      this.pos.x = clamped;
      if (this._wake) this._wake();
      return;
    }

    gsap.killTweensOf(this.pos);
    gsap.to(this.pos, {
      x: clamped,
      duration,
      ease: "power3.out",
      onUpdate: () => {
        if (this._wake) this._wake();
      },
    });
    if (this._wake) this._wake();
  }

  step(dir) {
    this.goTo(this.activeIndex + dir);
  }

  updateProgressUI() {
    const section = this.pane ? this.pane.closest("#services-arc") : null;
    if (!section) return;
    const bar = section.querySelector("[data-arc-progress]");
    if (bar) {
      const pct = this.maxIndex > 0 ? this.activeIndex / this.maxIndex : 1;
      bar.style.transform = `scaleX(${clamp(pct, 0.04, 1).toFixed(4)})`;
    }
    const prevBtn = section.querySelector("[data-arc-prev]");
    const nextBtn = section.querySelector("[data-arc-next]");
    if (prevBtn) prevBtn.disabled = this.activeIndex <= 0;
    if (nextBtn) nextBtn.disabled = this.activeIndex >= this.maxIndex;
  }

  init() {
    if (!this.pane || !this.items.length) return this;
    const pane = this.pane;
    const n = this.items.length;

    let el = pane.querySelector("canvas.arc-gallery-canvas");
    if (!el) {
      el = document.createElement("canvas");
      el.className = "arc-gallery-canvas";
      el.setAttribute("aria-hidden", "true");
      pane.appendChild(el);
    }
    this.el = el;

    // White pill cursor matching Selected Work's .cursor-disc[data-state=label]
    let dot = pane.querySelector("[data-cursor]");
    if (!dot) {
      dot = document.createElement("div");
      dot.setAttribute("data-cursor", "");
      dot.setAttribute("aria-hidden", "true");
      dot.className = "arc-cursor";
      pane.appendChild(dot);
    }
    dot.innerHTML =
      '<svg class="arc-cursor-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"></path></svg>' +
      "<span>VIEW SERVICE</span>";
    this.dot = dot;

    let srList = pane.querySelector(".arc-sr-list");
    if (!srList) {
      srList = document.createElement("ul");
      srList.className = "arc-sr-list";
      pane.appendChild(srList);
    }
    srList.innerHTML = this.items
      .map((it) => `<li><a href="${it.href}">${it.title}. ${it.caption}</a></li>`)
      .join("");

    const gl = el.getContext("webgl2", { premultipliedAlpha: true, antialias: true, alpha: true, powerPreference: "high-performance" });
    if (!gl) {
      pane.setAttribute("data-webgl", "0");
      return this;
    }
    this.gl = gl;
    pane.setAttribute("data-webgl", "1");
    el.setAttribute("data-webgl", "1");

    const shader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn("ArcGallery shader:", gl.getShaderInfoLog(s));
      return s;
    };
    const vs = shader(gl.VERTEX_SHADER, VERT);
    const fs = shader(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      pane.setAttribute("data-webgl", "0");
      return this;
    }

    const SX = 40;
    const SY = 5;
    const verts = [];
    for (let j = 0; j <= SY; j++) {
      for (let i = 0; i <= SX; i++) verts.push(i / SX - 0.5, j / SY - 0.5);
    }
    const idx = [];
    for (let j = 0; j < SY; j++) {
      for (let i = 0; i < SX; i++) {
        const a = j * (SX + 1) + i;
        idx.push(a, a + 1, a + SX + 1, a + 1, a + SX + 2, a + SX + 1);
      }
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);

    const u = (name) => gl.getUniformLocation(prog, name);
    const U = {
      view: u("uView"),
      center: u("uCenter"),
      size: u("uSize"),
      bend: u("uBend"),
      dist: u("uDist"),
      split: u("uSplit"),
      reveal: u("uReveal"),
      text: u("uText"),
      photo: u("uPhoto"),
      img: u("uImg"),
      radius: u("uRadius"),
      aspect: u("uPhotoAspect"),
      par: u("uPar"),
    };

    const textures = this.items.map(() => gl.createTexture());
    const photos = this.items.map(() => gl.createTexture());
    const photoUploaded = new Array(n).fill(false);
    const pictures = this.items.map((it) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.src = it.image;
      return img;
    });

    const getFamily = () => {
      const computed = getComputedStyle(pane).fontFamily;
      return computed && computed.trim() ? computed : "system-ui, -apple-system, sans-serif";
    };

    const uploadPhoto = (i, force) => {
      if (this.disposed) return;
      const img = pictures[i];
      const ready = img.complete && img.naturalWidth > 0;
      if (photoUploaded[i] && ready && !force) return;
      const source = ready
        ? img
        : makePlaceholderCanvas(this.size.w || 400, this.size.h || 320, this.size.top || 28, this.size.img || 260, this.dpr || 1);
      gl.bindTexture(gl.TEXTURE_2D, photos[i]);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (ready) photoUploaded[i] = true;
    };

    const paint = (i) => {
      if (this.disposed) return;
      const it = this.items[i];
      const cw = Math.round(this.size.w * this.dpr);
      const ch = Math.round(this.size.h * this.dpr);
      if (!cw || !ch) return;
      const c = document.createElement("canvas");
      c.width = cw;
      c.height = ch;
      const g = c.getContext("2d");
      if (!g) return;
      const family = getFamily();

      const namePx = this.size.name * this.dpr;
      g.textBaseline = "top";
      g.font = `${this.opts.titleWeight} ${namePx}px ${family}`;
      g.fillStyle = this.opts.accent;
      g.fillText(it.title, 0, 0);

      const top = this.size.top * this.dpr;
      const ih = this.size.img * this.dpr;
      if (it.caption) {
        const fsz = this.size.cap * this.dpr;
        g.font = `${this.opts.captionWeight} ${fsz}px ${family}`;
        g.fillStyle = this.opts.ink;
        let line = "";
        let y = top + ih + fsz * 1.05;
        for (const word of it.caption.split(" ")) {
          const test = line ? `${line} ${word}` : word;
          if (g.measureText(test).width > this.size.wrap * this.dpr && line) {
            g.fillText(line, 0, y);
            line = word;
            y += fsz * 1.38;
          } else {
            line = test;
          }
        }
        if (line) g.fillText(line, 0, y);
      }

      gl.bindTexture(gl.TEXTURE_2D, textures[i]);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };

    const paintAll = () => this.items.forEach((_, i) => paint(i));

    const layout = () => {
      this.refreshRect();
      this.W = pane.clientWidth || Math.round(this.paneRect?.width || 0);
      this.H = pane.clientHeight || Math.round(this.paneRect?.height || 0);
      if (!this.W || !this.H) return;
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(this.W * this.dpr);
      el.height = Math.round(this.H * this.dpr);
      const W = this.W;
      const H = this.H;
      const phone = W < 640;
      const upright = !phone && W < 1024 && H > W;
      const ratio = this.opts.ratio;
      const w = phone
        ? Math.min(W * 0.84, 390)
        : upright
          ? Math.min(W * 0.64, 540)
          : Math.min(W * 0.35, 580, (H * 0.76) / (0.048 * 1.7 + 1 / ratio + 0.032 * 4.4));
      const name = Math.max(w * 0.048, 16);
      const cap = Math.max(w * 0.032, 13);
      const wrap = phone ? w * 0.94 : w * 0.86;
      const top = name * 1.7;
      const img = w / ratio;
      this.size = { w, h: top + img + cap * (1.05 + 1.38 * 2.7), img, top, name, cap, wrap };
      this.gap = phone ? 18 : upright ? 22 : 28;
      paintAll();
      this.items.forEach((_, i) => uploadPhoto(i, false));
    };

    let then = performance.now();
    let prevPosX = this.pos.x;

    const frame = (now) => {
      if (this.disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - then) / 1000));
      then = now;
      const { curve, split, parallax, ratio, radius } = this.opts;

      const stepPx = Math.max(1, this.size.w + this.gap);
      const instVel = (this.pos.x - prevPosX) / dt;
      prevPosX = this.pos.x;

      // Smooth velocity swell spring
      const targetBend = this.reduced ? 0 : Math.min(1.15, Math.abs(instVel) * 0.44) * curve;
      const bendAccel = 28 * (targetBend - this.bend.x) - 2 * Math.sqrt(28) * 0.84 * this.bend.v;
      this.bend.v += bendAccel * dt;
      this.bend.x += this.bend.v * dt;
      const spl = this.reduced ? 0 : clamp(instVel * 0.0018, -0.006, 0.006) * split;

      // Clear & draw
      gl.viewport(0, 0, el.width, el.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.uniform2f(U.view, this.W, this.H);
      gl.uniform2f(U.size, this.size.w, this.size.h);
      gl.uniform1f(U.bend, this.bend.x);
      gl.uniform1f(U.dist, Math.max(900, this.W * 1.1));
      gl.uniform1f(U.split, spl);
      gl.uniform1i(U.text, 0);
      gl.uniform1i(U.photo, 1);
      gl.uniform4f(U.img, 0, this.size.top, this.size.w, this.size.img);
      gl.uniform1f(U.radius, radius);

      const cy = this.H * 0.01;
      const phone = this.W < 640;
      const wrapPad = Math.max(20, (this.W - Math.min(this.W * 0.92, 1448)) * 0.5);
      const maxShift = phone ? 0 : Math.max(0, this.W / 2 - wrapPad - this.size.w / 2);
      const norm = this.maxIndex > 0 ? clamp(this.pos.x / this.maxIndex, 0, 1) : 0.5;
      const anchorX = -maxShift * (1 - 2 * norm);

      this.hovered = -1;
      this.hits.length = 0;

      const since = this.reduced ? 99 : (performance.now() - this.born) / 1000;

      for (let i = 0; i < n; i++) {
        const x = anchorX + (i - this.pos.x) * stepPx;
        if (Math.abs(x) > this.W / 2 + this.size.w * 1.15) continue;
        const t = clamp((since - 0.05 - ((x + this.W / 2) / Math.max(1, this.W)) * 0.34) / 0.85);
        const rv = 1 - (1 - t) ** 3;
        if (rv <= 0) continue;
        gl.uniform1f(U.reveal, rv);
        gl.uniform1f(U.par, this.reduced ? 0 : clamp(x / Math.max(1, this.W * 0.5), -1.35, 1.35) * parallax);
        gl.uniform1f(U.aspect, pictures[i].naturalWidth ? pictures[i].naturalWidth / pictures[i].naturalHeight : ratio);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, photos[i]);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[i]);
        gl.uniform2f(U.center, x, cy);
        this.hits.push({ x, i });
        gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);

        const top = cy - this.size.h / 2 + this.size.top;
        if (
          this.ptr.inside &&
          !this.drag.down &&
          Math.abs(this.ptr.tx - x) < this.size.w / 2 &&
          this.ptr.ty > top &&
          this.ptr.ty < top + this.size.img
        ) {
          this.hovered = i;
        }
      }

      // Single-loop smooth white pill cursor tracking
      let cursorMoving = false;
      if (!this.isCoarse && dot) {
        const k = 1 - Math.exp(-dt * 16);
        this.ptr.cx += (this.ptr.lx - this.ptr.cx) * k;
        this.ptr.cy += (this.ptr.ly - this.ptr.cy) * k;
        this.ptr.onGoal = this.hovered >= 0 && !this.drag.down && !this.reduced ? 1 : 0;
        const ok = 1 - Math.exp(-dt * 14);
        this.ptr.on += (this.ptr.onGoal - this.ptr.on) * ok;
        const scale = 0.8 + this.ptr.on * 0.2;
        dot.style.transform = `translate3d(${this.ptr.cx.toFixed(1)}px, ${this.ptr.cy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        dot.style.opacity = this.ptr.on.toFixed(3);
        el.style.cursor = this.hovered >= 0 ? "none" : this.drag.down ? "grabbing" : "grab";
        if (
          Math.abs(this.ptr.lx - this.ptr.cx) + Math.abs(this.ptr.ly - this.ptr.cy) > 0.35 ||
          Math.abs(this.ptr.onGoal - this.ptr.on) > 0.005
        ) {
          cursorMoving = true;
        }
      }

      const gsap = getGsap();
      const moving =
        (Number.isFinite(since) && since < 1.8) ||
        Math.abs(instVel) > 1e-3 ||
        Math.abs(this.bend.x) > 1e-3 ||
        Math.abs(this.bend.v) > 1e-3 ||
        this.drag.down ||
        cursorMoving ||
        (gsap && gsap.isTweening(this.pos));

      if (this.visible && moving) this.raf = requestAnimationFrame(frame);
      else this.running = false;
    };

    const wake = () => {
      if (this.disposed || this.running || !this.visible) return;
      this.running = true;
      then = performance.now();
      this.raf = requestAnimationFrame(frame);
    };
    this._wake = wake;

    const io = new IntersectionObserver(
      ([entry]) => {
        this.visible = entry.isIntersecting;
        if (this.visible) {
          this.refreshRect();
          if (!Number.isFinite(this.born)) this.born = performance.now();
        }
        wake();
      },
      { rootMargin: "140px" },
    );
    io.observe(pane);

    layout();
    this.updateProgressUI();

    const loaders = pictures.map((img, i) => {
      const fn = () => {
        uploadPhoto(i, true);
        wake();
      };
      img.addEventListener("load", fn);
      img.addEventListener("error", fn);
      return fn;
    });

    const revealTimer = window.setTimeout(() => {
      if (!this.disposed && !Number.isFinite(this.born)) {
        this.born = performance.now();
        wake();
      }
    }, 450);

    Promise.all([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      ...pictures.map((img) => img.decode().catch(() => undefined)),
    ]).then(() => {
      if (this.disposed) return;
      window.clearTimeout(revealTimer);
      paintAll();
      this.items.forEach((_, i) => uploadPhoto(i, false));
      if (!Number.isFinite(this.born)) this.born = performance.now();
      wake();
    });

    const ro = new ResizeObserver(() => {
      clearTimeout(this.timer);
      this.timer = window.setTimeout(() => {
        layout();
        wake();
      }, 60);
    });
    ro.observe(pane);

    const onScrollCache = () => {
      if (this.visible) this.refreshRect();
    };
    window.addEventListener("scroll", onScrollCache, { passive: true });

    const onMove = (e) => {
      if (e.pointerType === "touch" || this.isCoarse) return;
      if (!this.paneRect) this.refreshRect();
      const b = this.paneRect;
      const lx = e.clientX - b.left;
      const ly = e.clientY - b.top;
      if (!this.ptr.inside) {
        this.ptr.cx = lx;
        this.ptr.cy = ly;
      }
      this.ptr.lx = lx;
      this.ptr.ly = ly;
      this.ptr.tx = lx - this.W / 2;
      this.ptr.ty = ly - this.H / 2;
      this.ptr.inside = true;
      wake();
    };

    const onLeave = () => {
      this.ptr.inside = false;
      this.ptr.onGoal = 0;
      wake();
    };

    const onDown = (e) => {
      if (this.reduced || e.button !== 0) return;
      const gsap = getGsap();
      if (gsap) gsap.killTweensOf(this.pos);
      this.drag.down = true;
      this.drag.id = e.pointerId;
      this.drag.x = e.clientX;
      this.drag.t = performance.now();
      this.drag.v = 0;
      this.drag.moved = 0;
      this.ptr.onGoal = 0;
      wake();
    };

    const onDrag = (e) => {
      if (!this.drag.down || e.pointerId !== this.drag.id) return;
      const now = performance.now();
      const dx = e.clientX - this.drag.x;
      this.drag.moved += Math.abs(dx);
      if (this.drag.moved > 6 && !pane.hasPointerCapture(e.pointerId)) {
        try { pane.setPointerCapture(e.pointerId); } catch (_) {}
      }
      const step = Math.max(1, this.size.w + this.gap);
      let next = this.pos.x - dx / step;
      if (next < 0) next *= 0.35;
      if (next > this.maxIndex) next = this.maxIndex + (next - this.maxIndex) * 0.35;
      this.pos.x = next;
      const v = -dx / step / Math.max(0.008, (now - this.drag.t) / 1000);
      this.drag.v += (v - this.drag.v) * 0.35;
      this.drag.x = e.clientX;
      this.drag.t = now;
      wake();
    };

    const onUp = (e) => {
      if (!this.drag.down || e.pointerId !== this.drag.id) return;
      this.drag.down = false;
      const projected = this.pos.x + clamp(this.drag.v * 0.18, -1.0, 1.0);
      this.goTo(Math.round(projected), 0.56);
    };

    const getPanelRect = (idxFound) => {
      this.refreshRect();
      const b = this.paneRect;
      const hit = this.hits.find((h) => h.i === idxFound);
      const phone = this.W < 640;
      const wrapPad = Math.max(20, (this.W - Math.min(this.W * 0.92, 1448)) * 0.5);
      const maxShift = phone ? 0 : Math.max(0, this.W / 2 - wrapPad - this.size.w / 2);
      const norm = this.maxIndex > 0 ? clamp(this.pos.x / this.maxIndex, 0, 1) : 0.5;
      const anchorX = -maxShift * (1 - 2 * norm);
      const xOff = hit ? hit.x : anchorX + (idxFound - this.pos.x) * (this.size.w + this.gap);
      const cy = this.H * 0.01;
      return {
        left: b.left + this.W / 2 + xOff - this.size.w / 2,
        top: b.top + this.H / 2 + cy - this.size.h / 2 + this.size.top,
        width: this.size.w,
        height: this.size.img,
      };
    };

    const onClick = (e) => {
      if (this.drag.moved > 6) return;
      let at = this.hovered;
      if (at < 0) {
        this.refreshRect();
        const b = this.paneRect;
        const tx = e.clientX - b.left - this.W / 2;
        const ty = e.clientY - b.top - this.H / 2;
        const top = this.H * 0.01 - this.size.h / 2 + this.size.top;
        const hit = this.hits.find(
          (h) => Math.abs(tx - h.x) < this.size.w / 2 && ty > top && ty < top + this.size.img,
        );
        if (hit) at = hit.i;
      }
      if (at < 0 || !this.items[at]) return;
      runOpenTransition(this.items[at], getPanelRect(at), at);
    };

    // Capture-phase wheel control: beats global Lenis when inside #services-arc,
    // steps cleanly 1 service at a time, and releases naturally at 0 (up) and 7 (down).
    const section = pane.closest("#services-arc");
    const onWheel = (e) => {
      if (this.reduced) return;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? this.H : 1;
      const raw = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit;
      if (Math.abs(raw) < 1) return;

      const dir = raw > 0 ? 1 : -1;
      const atStart = dir < 0 && this.activeIndex <= 0;
      const atEnd = dir > 0 && this.activeIndex >= this.maxIndex;

      if (atStart || atEnd) {
        // Release scrolling naturally to the page
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();

      clearTimeout(this.wheelIdleTimer);
      this.wheelIdleTimer = window.setTimeout(() => {
        this.wheelAccum = 0;
      }, 140);

      if (this.wheelLock) return;
      this.wheelAccum += raw;
      if (Math.abs(this.wheelAccum) < 22) return;

      this.wheelAccum = 0;
      this.wheelLock = true;
      this.step(dir);

      clearTimeout(this.wheelUnlockTimer);
      this.wheelUnlockTimer = window.setTimeout(() => {
        this.wheelLock = false;
      }, 360);
    };

    const onKey = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        this.step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        this.step(-1);
      }
    };

    const onPageShow = () => {
      transitioning = false;
      removeTransitionOverlay();
    };

    consumeReturnState(this);

    pane.addEventListener("wheel", onWheel, { passive: false, capture: true });
    pane.addEventListener("pointermove", onMove, { passive: true });
    pane.addEventListener("pointerleave", onLeave, { passive: true });
    pane.addEventListener("pointerdown", onDown);
    pane.addEventListener("pointermove", onDrag);
    pane.addEventListener("pointerup", onUp);
    pane.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClick);
    if (section) section.addEventListener("keydown", onKey);
    window.addEventListener("pageshow", onPageShow);

    this.cleanups.push(() => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(this.wheelIdleTimer);
      window.clearTimeout(this.wheelUnlockTimer);
      pictures.forEach((img, i) => {
        img.removeEventListener("load", loaders[i]);
        img.removeEventListener("error", loaders[i]);
      });
      cancelAnimationFrame(this.raf);
      io.disconnect();
      clearTimeout(this.timer);
      ro.disconnect();
      window.removeEventListener("scroll", onScrollCache);
      pane.removeEventListener("wheel", onWheel, { capture: true });
      pane.removeEventListener("pointermove", onMove);
      pane.removeEventListener("pointerleave", onLeave);
      pane.removeEventListener("pointerdown", onDown);
      pane.removeEventListener("pointermove", onDrag);
      pane.removeEventListener("pointerup", onUp);
      pane.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClick);
      if (section) section.removeEventListener("keydown", onKey);
      window.removeEventListener("pageshow", onPageShow);
      textures.forEach((t) => gl.deleteTexture(t));
      photos.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    });

    wake();
    return this;
  }

  destroy() {
    this.disposed = true;
    this.cleanups.forEach((fn) => fn());
    this.cleanups = [];
  }
}

let _cachedServices = null;

function loadServices() {
  if (_cachedServices) return Promise.resolve(_cachedServices);
  return fetch("/services/data.json")
    .then((res) => {
      if (!res.ok) throw new Error(`data.json ${res.status}`);
      return res.json();
    })
    .then((data) => {
      _cachedServices = (data.services || []).map((s) => ({
        slug: s.slug,
        image: s.image,
        title: s.title,
        caption: s.subtitle,
        href: s.route || `/services/${s.slug}`,
      }));
      return _cachedServices;
    });
}

export function mountArcGallery(pane) {
  if (!pane) return;
  if (pane.__arcInstance && !pane.__arcInstance.disposed) return pane.__arcInstance;

  if (window.__arcGallery && window.__arcGallery.pane && !document.body.contains(window.__arcGallery.pane)) {
    window.__arcGallery.destroy();
    window.__arcGallery = null;
  }

  Promise.all([loadScriptOnce("/components/vendor/gsap.min.js").catch(() => undefined), loadServices()])
    .then(([, items]) => {
      if (!document.body.contains(pane)) return;
      if (pane.__arcInstance && !pane.__arcInstance.disposed) return;

      const gallery = new ArcGallery(pane, items, {
        curve: 1,
        split: 1,
        parallax: 1,
        ratio: 1.48,
        accent: "#0a0a0a",
        ink: "rgba(10, 10, 10, 0.60)",
        titleWeight: 500,
        captionWeight: 400,
        radius: 10,
      }).init();

      pane.__arcInstance = gallery;
      window.__arcGallery = gallery;

      const section = pane.closest("#services-arc");
      if (section) {
        const prevBtn = section.querySelector("[data-arc-prev]");
        const nextBtn = section.querySelector("[data-arc-next]");
        if (prevBtn && !prevBtn.__bound) {
          prevBtn.__bound = true;
          prevBtn.addEventListener("click", () => gallery.step(-1));
        }
        if (nextBtn && !nextBtn.__bound) {
          nextBtn.__bound = true;
          nextBtn.addEventListener("click", () => gallery.step(1));
        }
      }
    })
    .catch((err) => {
      console.error("ArcGallery failed to initialize:", err);
      pane.setAttribute("data-webgl", "0");
    });
}

window.mountArcGallery = mountArcGallery;
window.__runServiceOpenTransition = runOpenTransition;

function autoInit() {
  const pane = document.getElementById("services-arc-canvas");
  if (pane) mountArcGallery(pane);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", autoInit);
} else {
  autoInit();
}

export default ArcGallery;

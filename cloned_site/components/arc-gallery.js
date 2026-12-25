/**
 * ArcGallery — Smooth, continuous sticky-scroll WebGL2 Services showcase.
 * - Zero wheel hijacking (works harmoniously with homepage Lenis / native scroll!)
 * - 3 prominent cards visible across desktop viewport (original ArcGallery presence)
 * - Continuous exponential damping inside a single WebGL2 RAF loop (zero stutter/jump)
 * - Zero red numbering; exact Selected Work white "VIEW SERVICE" cursor pill
 * - Exact-image lateral GSAP opening/closing transitions via sessionStorage
 * - First 8 curated services on homepage; all 18 services live on /services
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
  vec2 p = uCenter + aPos * uSize + vec2(0.0, (1.0 - uReveal) * uSize.y * 0.2);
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
  fit /= 1.32;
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
    float fringeR = max(0.0, tr - tc.a) * 0.36;
    float fringeB = max(0.0, tb - tc.a) * 0.36;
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
    texture(uPhoto, puv + split).r,
    texture(uPhoto, puv).g,
    texture(uPhoto, puv - split).b
  );

  photo = mix(photo, vec3(0.96, 0.96, 0.97), vBack * 0.14);
  vec4 fadedText = text * (1.0 - vBack * 0.24);
  float border = smoothstep(-1.5, -0.25, d) * inside;
  photo = mix(photo, photo * 0.92, border * 0.4);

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
      tl.to(shell, { x: -Math.min(96, vw * 0.08), opacity: 0.28, duration: 0.54, ease: "power3.inOut" }, 0);
    }
    tl.to(backdrop, { x: 0, duration: 0.52, ease: "power4.inOut" }, 0);
    tl.to(
      imgWrap,
      {
        left: targetLeft,
        top: targetTop,
        width: targetW,
        height: targetH,
        borderRadius: 12,
        duration: 0.58,
        ease: "power4.inOut",
      },
      0,
    );
    tl.to(img, { scale: 1.0, duration: 0.58, ease: "power4.inOut" }, 0);
  };

  if (img.complete && img.naturalWidth) go();
  else {
    const t = setTimeout(go, 70);
    img.addEventListener("load", () => { clearTimeout(t); go(); }, { once: true });
    img.addEventListener("error", () => { clearTimeout(t); go(); }, { once: true });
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
  gallery.setImmediate(idx);
  if (Number.isFinite(ret.scrollY) && ret.scrollY > 0) {
    window.scrollTo({ top: ret.scrollY, behavior: "auto" });
  }
}

export class ArcGallery {
  constructor(pane, items, opts = {}) {
    this.pane = typeof pane === "string" ? document.querySelector(pane) : pane;
    this.section = this.pane ? this.pane.closest("#services-arc") : null;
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
    this.pos = 0;
    this.target = 0;
    this.bend = { x: 0, v: 0 };
    this.drag = { down: false, x: 0, t: 0, v: 0, moved: 0, id: -1 };
    this.ptr = { lx: 0, ly: 0, cx: 0, cy: 0, tx: 0, ty: 0, inside: false, on: 0, onGoal: 0 };
    this.hovered = -1;
    this.prevHovered = -1;
    this.hits = [];
    this.size = { w: 0, h: 0, img: 0, top: 0, name: 0, cap: 0, wrap: 0 };
    this.gap = 28;
    this.W = 0;
    this.H = 0;
    this.dpr = 1;
    this.paneRect = null;
    this.sectionTop = 0;
    this.sectionScrollable = 1;
    this.progressBar = null;
    this.prevBtn = null;
    this.nextBtn = null;
    this.cleanups = [];
    this.isCoarse = window.matchMedia("(pointer: coarse)").matches;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.isMobile = window.innerWidth < 768;
  }

  get maxIndex() {
    return Math.max(0, this.items.length - 1);
  }

  refreshRect() {
    if (this.pane) this.paneRect = this.pane.getBoundingClientRect();
    if (this.section) {
      const r = this.section.getBoundingClientRect();
      this.sectionTop = r.top + window.scrollY;
      this.sectionScrollable = Math.max(1, this.section.offsetHeight - window.innerHeight);
    }
  }

  setImmediate(idx) {
    const c = clamp(idx, 0, this.maxIndex);
    this.activeIndex = c;
    this.pos = c;
    this.target = c;
    this.updateUI();
    if (this._wake) this._wake();
  }

  /**
   * Uses cached sectionTop/sectionScrollable so sticky scrolling stays 100% smooth
   * and continuous with zero layout thrashing or wheel hijacking.
   */
  syncFromScroll() {
    if (this.isMobile || this.drag.down || !this.section) return;
    if (this.sectionScrollable <= 1) this.refreshRect();
    const p = clamp((window.scrollY - this.sectionTop) / this.sectionScrollable, 0, 1);
    this.target = p * this.maxIndex;
    this.activeIndex = Math.round(this.target);
    this.updateUI();
    if (this._wake) this._wake();
  }

  scrollToIndex(idx) {
    const c = clamp(idx, 0, this.maxIndex);
    this.activeIndex = c;
    this.target = c;
    if (!this.isMobile && this.section) {
      this.refreshRect();
      if (this.sectionScrollable > 1) {
        const y = this.sectionTop + (c / Math.max(1, this.maxIndex)) * this.sectionScrollable;
        window.scrollTo({ top: y, behavior: this.reduced ? "auto" : "smooth" });
        this.updateUI();
        if (this._wake) this._wake();
        return;
      }
    }
    if (this.reduced) this.pos = c;
    this.updateUI();
    if (this._wake) this._wake();
  }

  step(dir) {
    this.scrollToIndex(this.activeIndex + dir);
  }

  /**
   * Drives the site's REAL global Selected Work cursor (.cursor-root > .cursor-disc)
   * with zero duplicate cursor elements and zero blank circles.
   */
  syncGlobalCursor(active) {
    if (this.isCoarse || !this.el) return;
    if (active) {
      if (this.el.getAttribute("data-cursor") !== "VIEW SERVICE") {
        this.el.setAttribute("data-cursor", "VIEW SERVICE");
        this.el.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
      }
    } else if (this.el.hasAttribute("data-cursor")) {
      this.el.removeAttribute("data-cursor");
      this.el.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
    }
  }

  updateUI() {
    if (this.progressBar) {
      const pct = this.maxIndex > 0 ? this.target / this.maxIndex : 1;
      this.progressBar.style.transform = `scaleX(${clamp(pct, 0.04, 1).toFixed(4)})`;
    }
    if (this.prevBtn) this.prevBtn.disabled = this.activeIndex <= 0;
    if (this.nextBtn) this.nextBtn.disabled = this.activeIndex >= this.maxIndex;
  }

  init() {
    if (!this.pane || !this.items.length) return this;
    const pane = this.pane;
    const n = this.items.length;

    if (this.section) {
      this.progressBar = this.section.querySelector("[data-arc-progress]");
      this.prevBtn = this.section.querySelector("[data-arc-prev]");
      this.nextBtn = this.section.querySelector("[data-arc-next]");
    }

    let el = pane.querySelector("canvas.arc-gallery-canvas");
    if (!el) {
      el = document.createElement("canvas");
      el.className = "arc-gallery-canvas";
      el.setAttribute("aria-hidden", "true");
      pane.appendChild(el);
    }
    this.el = el;

    // Remove any duplicate local .arc-cursor — we reuse the REAL global Selected Work cursor!
    pane.querySelectorAll(".arc-cursor, [data-cursor]").forEach((n) => {
      if (n !== el) n.remove();
    });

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

    const SX = 32;
    const SY = 4;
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
        : makePlaceholderCanvas(this.size.w || 420, this.size.h || 360, this.size.top || 30, this.size.img || 280, this.dpr || 1);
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

    // Prominent 3-card composition matching the original ArcGallery proportions
    const layout = () => {
      this.isMobile = window.innerWidth < 768;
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
      // On desktop, size so 3 prominent cards fill the viewport cleanly with spacious gaps
      const maxHWidth = (H * 0.88) / (0.044 * 1.65 + 1 / ratio + 0.03 * 3.8);
      const w = phone
        ? Math.min(W * 0.84, 380)
        : upright
          ? Math.min(W * 0.62, 540, maxHWidth)
          : Math.min(W * 0.31, 560, maxHWidth);
      const name = Math.max(w * 0.044, 16);
      const cap = Math.max(w * 0.03, 13);
      const wrap = phone ? w * 0.94 : w * 0.88;
      const top = name * 1.65;
      const img = w / ratio;
      this.size = { w, h: top + img + cap * (1.05 + 1.38 * 2.5), img, top, name, cap, wrap };
      this.gap = phone ? 18 : upright ? 22 : 28;
      paintAll();
      this.items.forEach((_, i) => uploadPhoto(i, false));
    };

    let then = performance.now();
    let prevPos = this.pos;

    const frame = (now) => {
      if (this.disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - then) / 1000));
      then = now;
      const { curve, split, parallax, ratio, radius } = this.opts;

      // Zero-cost continuous sync directly from cached runway coordinates inside the single RAF loop
      if (!this.isMobile && !this.drag.down && this.sectionScrollable > 1) {
        const p = clamp((window.scrollY - this.sectionTop) / this.sectionScrollable, 0, 1);
        this.target = p * this.maxIndex;
        const idxNow = Math.round(this.target);
        if (idxNow !== this.activeIndex) {
          this.activeIndex = idxNow;
          this.updateUI();
        }
      }

      // Continuous exponential damping toward target (zero stutter, zero jumps)
      if (!this.drag.down) {
        const kPos = this.reduced ? 1 : 1 - Math.exp(-dt * 10);
        this.pos += (this.target - this.pos) * kPos;
      }

      const stepPx = Math.max(1, this.size.w + this.gap);
      const instVel = (this.pos - prevPos) / dt;
      prevPos = this.pos;

      // Velocity swell spring
      const targetBend = this.reduced ? 0 : Math.min(1.1, Math.abs(instVel) * 0.4) * curve;
      const bendAccel = 26 * (targetBend - this.bend.x) - 2 * Math.sqrt(26) * 0.86 * this.bend.v;
      this.bend.v += bendAccel * dt;
      this.bend.x += this.bend.v * dt;
      const spl = this.reduced ? 0 : clamp(instVel * 0.0015, -0.005, 0.005) * split;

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

      const cy = 0;
      const phone = this.W < 640;
      const wrapPad = Math.max(20, (this.W - Math.min(this.W * 0.92, 1448)) * 0.5);
      // Anchor flush-left at start, flowing cleanly through center to flush-right at end
      const maxShift = phone ? 0 : Math.max(0, this.W / 2 - wrapPad - this.size.w / 2);
      const norm = this.maxIndex > 0 ? clamp(this.pos / this.maxIndex, 0, 1) : 0.5;
      const anchorX = -maxShift * (1 - 2 * norm);

      this.hovered = -1;
      this.hits.length = 0;

      const since = this.reduced ? 99 : (performance.now() - this.born) / 1000;

      for (let i = 0; i < n; i++) {
        const x = anchorX + (i - this.pos) * stepPx;
        if (Math.abs(x) > this.W / 2 + this.size.w * 1.2) continue;
        const t = clamp((since - 0.04 - ((x + this.W / 2) / Math.max(1, this.W)) * 0.3) / 0.8);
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

      // Reuse the REAL global Selected Work cursor (zero duplicate, zero blank circle!)
      const isHoveringCard = this.hovered >= 0 && !this.drag.down && this.ptr.inside;
      if (this.hovered !== this.prevHovered) {
        this.prevHovered = this.hovered;
        this.syncGlobalCursor(isHoveringCard);
      }
      el.style.cursor = this.drag.down ? "grabbing" : isHoveringCard ? "pointer" : "grab";

      const moving =
        (Number.isFinite(since) && since < 1.6) ||
        Math.abs(this.target - this.pos) > 0.0005 ||
        Math.abs(instVel) > 0.002 ||
        Math.abs(this.bend.x) > 0.002 ||
        Math.abs(this.bend.v) > 0.002 ||
        this.drag.down;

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
          this.syncFromScroll();
        }
        wake();
      },
      { rootMargin: "160px" },
    );
    io.observe(this.section || pane);

    layout();
    this.syncFromScroll();
    this.updateUI();

    const loaders = pictures.map((img, i) => {
      const fn = () => { uploadPhoto(i, true); wake(); };
      img.addEventListener("load", fn);
      img.addEventListener("error", fn);
      return fn;
    });

    const revealTimer = window.setTimeout(() => {
      if (!this.disposed && !Number.isFinite(this.born)) {
        this.born = performance.now();
        wake();
      }
    }, 400);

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

    const onWindowLoad = () => {
      layout();
      this.syncFromScroll();
      wake();
    };
    window.addEventListener("load", onWindowLoad, { once: true });

    const ro = new ResizeObserver(() => {
      clearTimeout(this.timer);
      this.timer = window.setTimeout(() => {
        layout();
        this.syncFromScroll();
        wake();
      }, 60);
    });
    ro.observe(pane);
    if (this.section) ro.observe(this.section);

    const onScroll = () => {
      this.syncFromScroll();
    };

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
      this.hovered = -1;
      this.prevHovered = -1;
      this.syncGlobalCursor(false);
      wake();
    };
    const onDown = (e) => {
      if (this.reduced || e.button !== 0) return;
      this.drag.down = true;
      this.drag.id = e.pointerId;
      this.drag.x = e.clientX;
      this.drag.t = performance.now();
      this.drag.v = 0;
      this.drag.moved = 0;
      this.syncGlobalCursor(false);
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
      let next = this.pos - dx / step;
      if (next < 0) next *= 0.35;
      if (next > this.maxIndex) next = this.maxIndex + (next - this.maxIndex) * 0.35;
      this.pos = next;
      this.target = clamp(next, 0, this.maxIndex);
      this.drag.x = e.clientX;
      this.drag.t = now;
      wake();
    };
    const onUp = (e) => {
      if (!this.drag.down || e.pointerId !== this.drag.id) return;
      this.drag.down = false;
      const nearest = Math.round(clamp(this.pos, 0, this.maxIndex));
      this.activeIndex = nearest;
      this.target = nearest;
      this.updateUI();
      wake();
    };

    const getPanelRect = (idxFound) => {
      this.refreshRect();
      const b = this.paneRect;
      const hit = this.hits.find((h) => h.i === idxFound);
      const phone = this.W < 640;
      const wrapPad = Math.max(20, (this.W - Math.min(this.W * 0.92, 1448)) * 0.5);
      const maxShift = phone ? 0 : Math.max(0, this.W / 2 - wrapPad - this.size.w / 2);
      const norm = this.maxIndex > 0 ? clamp(this.pos / this.maxIndex, 0, 1) : 0.5;
      const anchorX = -maxShift * (1 - 2 * norm);
      const xOff = hit ? hit.x : anchorX + (idxFound - this.pos) * (this.size.w + this.gap);
      return {
        left: b.left + this.W / 2 + xOff - this.size.w / 2,
        top: b.top + this.H / 2 - this.size.h / 2 + this.size.top,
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
        const top = -this.size.h / 2 + this.size.top;
        const hit = this.hits.find((h) => Math.abs(tx - h.x) < this.size.w / 2 && ty > top && ty < top + this.size.img);
        if (hit) at = hit.i;
      }
      if (at < 0 || !this.items[at]) return;
      runOpenTransition(this.items[at], getPanelRect(at), at);
    };

    const onKey = (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); this.step(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); this.step(-1); }
    };

    const onPageShow = () => {
      transitioning = false;
      removeTransitionOverlay();
    };

    consumeReturnState(this);

    window.addEventListener("scroll", onScroll, { passive: true });
    pane.addEventListener("pointermove", onMove, { passive: true });
    pane.addEventListener("pointerleave", onLeave, { passive: true });
    // Dedicated horizontal touch swipe handling for genuine mobile touchscreens.
    // Vertical touch drags pass straight through to native page scrolling.
    const touch = { active: false, x: 0, y: 0, locked: null };
    const onTouchStart = (e) => {
      if (this.reduced || !e.touches || e.touches.length !== 1) return;
      touch.active = true;
      touch.x = e.touches[0].clientX;
      touch.y = e.touches[0].clientY;
      touch.locked = null;
      this.drag.moved = 0;
    };
    const onTouchMove = (e) => {
      if (!touch.active || !e.touches || e.touches.length !== 1) return;
      const cx = e.touches[0].clientX;
      const cy = e.touches[0].clientY;
      const dx = cx - touch.x;
      const dy = cy - touch.y;
      if (touch.locked === null) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        touch.locked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }
      if (touch.locked !== "x") return;
      e.preventDefault();
      this.drag.moved += Math.abs(dx);
      const step = Math.max(1, this.size.w + this.gap);
      let next = this.pos - dx / step;
      if (next < 0) next *= 0.35;
      if (next > this.maxIndex) next = this.maxIndex + (next - this.maxIndex) * 0.35;
      this.pos = next;
      this.target = clamp(next, 0, this.maxIndex);
      this.activeIndex = Math.round(this.target);
      this.updateUI();
      touch.x = cx;
      touch.y = cy;
      wake();
    };
    const onTouchEnd = () => {
      if (!touch.active) return;
      touch.active = false;
      if (touch.locked === "x") {
        const nearest = Math.round(clamp(this.pos, 0, this.maxIndex));
        this.activeIndex = nearest;
        this.target = nearest;
        this.updateUI();
        wake();
      }
      touch.locked = null;
    };

    pane.addEventListener("pointerdown", onDown);
    pane.addEventListener("pointermove", onDrag);
    pane.addEventListener("pointerup", onUp);
    pane.addEventListener("pointercancel", onUp);
    pane.addEventListener("touchstart", onTouchStart, { passive: true });
    pane.addEventListener("touchmove", onTouchMove, { passive: false });
    pane.addEventListener("touchend", onTouchEnd, { passive: true });
    pane.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("click", onClick);
    if (this.section) this.section.addEventListener("keydown", onKey);
    window.addEventListener("pageshow", onPageShow);

    this.cleanups.push(() => {
      window.clearTimeout(revealTimer);
      pictures.forEach((img, i) => {
        img.removeEventListener("load", loaders[i]);
        img.removeEventListener("error", loaders[i]);
      });
      cancelAnimationFrame(this.raf);
      io.disconnect();
      clearTimeout(this.timer);
      ro.disconnect();
      window.removeEventListener("load", onWindowLoad);
      window.removeEventListener("scroll", onScroll);
      pane.removeEventListener("pointermove", onMove);
      pane.removeEventListener("pointerleave", onLeave);
      pane.removeEventListener("pointerdown", onDown);
      pane.removeEventListener("pointermove", onDrag);
      pane.removeEventListener("pointerup", onUp);
      pane.removeEventListener("pointercancel", onUp);
      pane.removeEventListener("touchstart", onTouchStart);
      pane.removeEventListener("touchmove", onTouchMove);
      pane.removeEventListener("touchend", onTouchEnd);
      pane.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("click", onClick);
      if (this.section) this.section.removeEventListener("keydown", onKey);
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
      // Show the curated 8 featured services on the homepage ArcGallery; all 18 live on /services
      _cachedServices = (data.services || []).slice(0, 8).map((s) => ({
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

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

function resetServicesVisualState() {
  transitioning = false;
  document.querySelectorAll("[data-svc-transition-overlay]").forEach((n) => n.remove());
  const gsap = getGsap();
  const shell = document.getElementById("site-shell") || document.querySelector("main");
  if (shell && shell.__svcShifted) {
    shell.__svcShifted = false;
    if (gsap) gsap.set(shell, { clearProps: "transform,opacity,pointerEvents,visibility" });
    else {
      shell.style.transform = "";
      shell.style.opacity = "";
      shell.style.pointerEvents = "";
      shell.style.visibility = "";
    }
  }
  const section = document.getElementById("services-arc");
  const stage = section ? section.querySelector(".services-arc-stage") : null;
  [section, stage].forEach((node) => {
    if (!node) return;
    if (gsap) {
      gsap.killTweensOf(node);
      gsap.set(node, { clearProps: "transform,opacity,pointerEvents,visibility" });
    } else {
      node.style.transform = "";
      node.style.opacity = "";
      node.style.pointerEvents = "";
      node.style.visibility = "";
    }
  });
}

function removeTransitionOverlay() {
  resetServicesVisualState();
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
    transitioning = false;
    window.location.assign(item.href);
    return;
  }

  const gsap = getGsap();
  if (!gsap) {
    transitioning = false;
    window.location.assign(item.href);
    return;
  }

  removeTransitionOverlay();

  // Compute exact destination full-bleed hero bounds:
  // .svc-hero-full { top: 0; left: 0; width: 100vw; height: min(92svh, 56rem [896px]); border-radius: 0; }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const targetW = vw;
  const targetH = Math.min(vh * 0.92, 896);

  // Use a single GPU-composited transition layer sitting BELOW the persistent global navbar (z-index: 60).
  const overlay = document.createElement("div");
  overlay.setAttribute("data-svc-transition-overlay", "");
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:55;pointer-events:all;overflow:hidden;background:transparent;";

  // Clone rendered at exact destination full-bleed size, then INVERSE-scaled/translated back to the card rect
  // so ONLY GPU transform + clip-path animate (zero left/top/width/height layout thrash!).
  const imgWrap = document.createElement("div");
  imgWrap.style.cssText =
    `position:fixed;left:0;top:0;width:${targetW}px;height:${targetH}px;` +
    "overflow:hidden;transform-origin:0 0;will-change:transform,clip-path;";

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = "";
  img.style.cssText =
    "width:100%;height:100%;object-fit:cover;object-position:center;display:block;will-change:transform;";
  imgWrap.appendChild(img);
  overlay.appendChild(imgWrap);

  const scaleX = rect.width / Math.max(1, targetW);
  const scaleY = rect.height / Math.max(1, targetH);
  const dx = rect.left;
  const dy = rect.top;

  // Match initial visual framing directly over the clicked card before painting
  gsap.set(imgWrap, {
    x: dx,
    y: dy,
    scaleX,
    scaleY,
    clipPath: "inset(0px round 10px)",
  });

  const stage = document.querySelector("#services-arc .services-arc-stage");
  const startAnim = () => {
    document.body.appendChild(overlay);

    const tl = gsap.timeline({
      onComplete: () => {
        transitioning = false;
        window.location.assign(item.href);
      },
    });

    // Subtle fade + scale-down of surrounding Services gallery (navbar stays persistent above at z-index 60!)
    if (stage) {
      tl.to(stage, { scale: 0.96, opacity: 0.12, duration: 0.55, ease: "power3.inOut" }, 0);
    }

    // GPU-only FLIP expansion straight to exact full-bleed hero bounds (~0.7s, power4.inOut ≈ cubic-bezier(0.76,0,0.24,1))
    tl.to(
      imgWrap,
      {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        clipPath: "inset(0px round 0px)",
        duration: 0.7,
        ease: "power4.inOut",
      },
      0,
    );
  };

  // Decode exact image before starting animation (with graceful immediate fallback on error/timeout)
  const decodeImg = new Image();
  decodeImg.src = item.image;
  let started = false;
  const safeStart = () => {
    if (started) return;
    started = true;
    startAnim();
  };
  const guard = setTimeout(safeStart, 180);
  if (typeof decodeImg.decode === "function") {
    decodeImg
      .decode()
      .then(() => { clearTimeout(guard); safeStart(); })
      .catch(() => { clearTimeout(guard); safeStart(); });
  } else if (decodeImg.complete) {
    clearTimeout(guard);
    safeStart();
  } else {
    decodeImg.addEventListener("load", () => { clearTimeout(guard); safeStart(); }, { once: true });
    decodeImg.addEventListener("error", () => { clearTimeout(guard); safeStart(); }, { once: true });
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
    this.scrollPos = 0;
    this.velocity = 0;
    this.momentum = 0;
    this.leftPad = 48;
    this.lastScrollY = window.scrollY;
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

  modIndex(v) {
    const n = this.items.length || 1;
    return ((Math.round(v) % n) + n) % n;
  }

  setImmediate(idx) {
    this.activeIndex = this.modIndex(idx);
    this.pos = idx;
    this.target = idx;
    this.scrollPos = clamp(idx, 0, this.maxIndex);
    this.velocity = 0;
    this.momentum = 0;
    this.updateUI();
    if (this._wake) this._wake();
  }

  /**
   * Finite single-pass vertical page scroll [0, maxIndex].
   * Independent from infinite horizontal drag/arrow navigation.
   */
  syncFromScroll() {
    if (this.isMobile || this.drag.down || !this.section) {
      this.lastScrollY = window.scrollY;
      return;
    }
    const y = window.scrollY;
    const dy = y - this.lastScrollY;
    this.lastScrollY = y;
    if (!dy || Math.abs(dy) > 600) return;
    const inRunway = y >= this.sectionTop - 10 && y <= this.sectionTop + this.sectionScrollable + 10;
    if (!inRunway) return;
    const nextScroll = clamp(this.scrollPos + (dy / Math.max(1, this.sectionScrollable)) * this.maxIndex, 0, this.maxIndex);
    const delta = nextScroll - this.scrollPos;
    if (Math.abs(delta) < 0.0001) return;
    this.scrollPos = nextScroll;
    this.target += delta;
    this.activeIndex = this.modIndex(this.target);
    this.updateUI();
    if (this._wake) this._wake();
  }

  scrollToIndex(dirOrTarget) {
    this.momentum = 0;
    this.target = dirOrTarget;
    this.activeIndex = this.modIndex(this.target);
    this.updateUI();
    if (this._wake) this._wake();
  }

  step(dir) {
    // Arrows loop INFINITELY across all 8 cards (no endpoint clamping, no disabling)
    this.momentum = 0;
    this.target = Math.round(this.target) + dir;
    this.activeIndex = this.modIndex(this.target);
    this.updateUI();
    if (this._wake) this._wake();
  }

  updateUI() {
    const n = this.items.length || 1;
    const idx = this.modIndex(this.target);
    const progress = n > 1 ? idx / (n - 1) : 1;
    if (this.progressBar) {
      this.progressBar.style.transform = `scaleX(${clamp(progress, 0.04, 1).toFixed(4)})`;
    }
    // Arrows stay permanently enabled for infinite bidirectional cycling
    if (this.prevBtn) this.prevBtn.disabled = false;
    if (this.nextBtn) this.nextBtn.disabled = false;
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
      // Align first card's left edge EXACTLY with the Services heading (eliminates .wrap padding mismatch!)
      const heading = this.section ? this.section.querySelector(".services-arc-heading") : null;
      if (heading && this.paneRect) {
        const hr = heading.getBoundingClientRect();
        this.leftPad = Math.max(0, hr.left - this.paneRect.left);
      } else {
        this.leftPad = phone ? 20 : 58;
      }
      paintAll();
      this.items.forEach((_, i) => uploadPhoto(i, false));
    };

    let then = performance.now();
    let prevPos = this.pos;

    // Continuous RAF + lerp physics (current += (target - current) * 0.08) + velocity momentum + infinite loop
    const frame = (now) => {
      if (this.disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - then) / 1000));
      then = now;
      const { curve, split, parallax, ratio, radius } = this.opts;

      // Apply decaying release momentum into UNBOUNDED target for smooth infinite horizontal drag
      if (!this.drag.down && Math.abs(this.momentum) > 0.0001) {
        this.target += this.momentum;
        this.momentum *= Math.pow(0.92, dt * 60);
        if (Math.abs(this.momentum) <= 0.0001) this.momentum = 0;
      }

      // Smooth continuous lerp toward target (infinite horizontal coordinates)
      const prevPosLocal = this.pos;
      const lerpFactor = this.reduced ? 1 : 0.08;
      this.pos += (this.target - this.pos) * lerpFactor;
      this.velocity = this.pos - prevPosLocal;

      const idxNow = this.modIndex(this.target);
      if (idxNow !== this.activeIndex) {
        this.activeIndex = idxNow;
        this.updateUI();
      }

      const stepPx = Math.max(1, this.size.w + this.gap);
      const instVel = this.velocity / dt;
      prevPos = this.pos;

      // Velocity swell spring (subtle physical response; settles flat to 0 at rest)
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
      this.hovered = -1;
      this.hits.length = 0;

      const since = this.reduced ? 99 : (performance.now() - this.born) / 1000;

      // Left-aligned originX so card 0 aligns flush with the Services heading (eliminates left empty gap!)
      const originX = -this.W / 2 + this.leftPad + this.size.w / 2;
      // Seamless bidirectional modular loop for horizontal drag & arrow navigation
      const base = Math.floor(this.pos);
      const reachLeft = Math.ceil((this.W / 2 + originX + this.size.w) / stepPx) + 1;
      const reachRight = Math.ceil((this.W / 2 - originX + this.size.w) / stepPx) + 1;
      for (let k = base - reachLeft; k <= base + reachRight; k++) {
        const i = ((k % n) + n) % n;
        const x = originX + (k - this.pos) * stepPx;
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
      el.style.cursor = this.isCoarse ? (this.drag.down ? "grabbing" : isHoveringCard ? "pointer" : "grab") : "none";

      const moving =
        (Number.isFinite(since) && since < 1.6) ||
        Math.abs(this.target - this.pos) > 0.0004 ||
        Math.abs(this.velocity) > 0.0002 ||
        Math.abs(this.momentum) > 0.0001 ||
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
      this.momentum = 0;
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
      const dIdx = -dx / step;
      // Horizontal drag is INFINITE across all 8 cards
      this.target += dIdx;
      const dtSec = Math.max(0.008, (now - this.drag.t) / 1000);
      const v = dIdx / dtSec;
      this.drag.v += (v - this.drag.v) * 0.4;
      this.drag.x = e.clientX;
      this.drag.t = now;
      wake();
    };
    const onUp = (e) => {
      if (!this.drag.down || e.pointerId !== this.drag.id) return;
      this.drag.down = false;
      // Apply smooth velocity-based release momentum into the RAF lerp loop
      this.momentum = clamp(this.drag.v * 0.045, -0.35, 0.35);
      this.activeIndex = this.modIndex(this.target);
      this.updateUI();
      wake();
    };

    const getPanelRect = (idxFound) => {
      this.refreshRect();
      const b = this.paneRect;
      const hit = this.hits.find((h) => h.i === idxFound);
      const xOff = hit ? hit.x : 0;
      return {
        left: b.left + this.W / 2 + xOff - this.size.w / 2,
        top: b.top + this.H / 2 - this.size.h / 2 + this.size.top,
        width: this.size.w,
        height: this.size.img,
      };
    };

    // Wheel & trackpad:
    // - Horizontal trackpad swipe (dx): INFINITE loop across all 8 cards.
    // - Vertical wheel scroll (dy): FINITE single pass [0, maxIndex] — releases native page scroll immediately at card 8 / card 1!
    const onWheel = (e) => {
      if (this.reduced) return;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? this.H : 1;
      const dx = e.deltaX * unit;
      const dy = e.deltaY * unit;
      const isHoriz = Math.abs(dx) > Math.abs(dy);
      const raw = isHoriz ? dx : dy;
      if (Math.abs(raw) < 0.5) return;

      if (isHoriz) {
        // Horizontal trackpad: infinite smooth gliding
        e.preventDefault();
        e.stopPropagation();
        const normalized = clamp(raw, -220, 220);
        this.momentum = 0;
        this.target += normalized / Math.max(1, this.size.w + this.gap);
        this.activeIndex = this.modIndex(this.target);
        this.updateUI();
        wake();
        return;
      }

      // Vertical wheel: finite single pass through cards 1 -> 8 only
      const atStart = this.scrollPos <= 0.001;
      const atEnd = this.scrollPos >= this.maxIndex - 0.001;
      if ((raw > 0 && atEnd) || (raw < 0 && atStart)) {
        // Immediately release native vertical page scrolling with zero trap!
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      const normalized = clamp(raw, -220, 220);
      const delta = normalized / Math.max(1, this.size.w + this.gap);
      const nextScroll = clamp(this.scrollPos + delta, 0, this.maxIndex);
      const applied = nextScroll - this.scrollPos;
      this.scrollPos = nextScroll;
      this.momentum = 0;
      this.target += applied;
      this.activeIndex = this.modIndex(this.target);
      this.updateUI();
      wake();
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
      resetServicesVisualState();
      this.drag.down = false;
      this.momentum = 0;
      this.updateUI();
      wake();
    };
    const onPageHide = () => {
      resetServicesVisualState();
    };

    consumeReturnState(this);

    window.addEventListener("scroll", onScroll, { passive: true });
    pane.addEventListener("pointermove", onMove, { passive: true });
    pane.addEventListener("pointerleave", onLeave, { passive: true });
    // Dedicated horizontal touch swipe handling with momentum for genuine mobile touchscreens.
    // Vertical touch drags pass straight through to native page scrolling.
    const touch = { active: false, x: 0, y: 0, t: 0, v: 0, locked: null };
    const onTouchStart = (e) => {
      if (this.reduced || !e.touches || e.touches.length !== 1) return;
      touch.active = true;
      touch.x = e.touches[0].clientX;
      touch.y = e.touches[0].clientY;
      touch.t = performance.now();
      touch.v = 0;
      touch.locked = null;
      this.drag.moved = 0;
      this.momentum = 0;
    };
    const onTouchMove = (e) => {
      if (!touch.active || !e.touches || e.touches.length !== 1) return;
      const now = performance.now();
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
      const dIdx = -dx / step;
      // Horizontal touch swipe is INFINITE across all 8 cards (vertical swipes pass through to native scroll)
      this.target += dIdx;
      const dtSec = Math.max(0.008, (now - touch.t) / 1000);
      touch.v += (dIdx / dtSec - touch.v) * 0.4;
      this.activeIndex = this.modIndex(this.target);
      this.updateUI();
      touch.x = cx;
      touch.y = cy;
      touch.t = now;
      wake();
    };
    const onTouchEnd = () => {
      if (!touch.active) return;
      touch.active = false;
      if (touch.locked === "x") {
        this.momentum = clamp(touch.v * 0.045, -0.35, 0.35);
        this.activeIndex = this.modIndex(this.target);
        this.updateUI();
        wake();
      }
      touch.locked = null;
    };

    pane.addEventListener("wheel", onWheel, { passive: false });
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
    window.addEventListener("pagehide", onPageHide);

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
      pane.removeEventListener("wheel", onWheel);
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
      window.removeEventListener("pagehide", onPageHide);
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

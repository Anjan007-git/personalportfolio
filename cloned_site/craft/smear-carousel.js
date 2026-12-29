/* Standalone adaptation of the supplied 21st.dev SmearCarousel component for #craft.
   - Preserves the exact WebGL2 smear/flare/blur/saturation/rounding shaders and spring physics.
   - Restores continuous vertical scroll-driven forward/reverse progression from #craft (--p).
   - Keeps drag, throw, click-to-center, horizontal wheel, and ArrowLeft/ArrowRight as supplementary controls.
   - Reads all 9 existing images and alt text directly from .craft-reel in original DOM order.
   - Leaves the section heading, paragraph, fire-burn transition, and all other sections untouched. */
(function () {
  "use strict";

  var COLUMNS = 72;
  var ROWS = 12;

  var COVER_GLSL = [
    "vec2 cover(vec2 uv, vec2 box, vec2 img) {",
    "  float rb = box.x / box.y;",
    "  float ri = img.x / img.y;",
    "  vec2 s = rb > ri ? vec2(1.0, ri / rb) : vec2(rb / ri, 1.0);",
    "  return (uv - 0.5) * s + 0.5;",
    "}"
  ].join("\n");

  var VERTEX = [
    "#version 300 es",
    "in vec2 aPos;",
    "uniform vec2 uView;",
    "uniform vec2 uCard;",
    "uniform float uCenter;",
    "uniform float uScale;",
    "uniform float uStart;",
    "uniform float uPush;",
    "uniform float uFlare;",
    "out vec2 vUv;",
    "out vec2 vLocal;",
    "out float vT;",
    "out float vStretch;",
    "void main() {",
    "  vec2 local = (aPos - 0.5) * uCard * uScale;",
    "  float hw = uView.x * 0.5;",
    "  float nx = (uCenter + local.x) / hw;",
    "  float t = max(0.0, abs(nx) - uStart) / (1.0 - uStart);",
    "  float x = sign(nx) * (abs(nx) + uPush * t * t * t);",
    "  float y = local.y * (1.0 + uFlare * t * t) / (uView.y * 0.5);",
    "  gl_Position = vec4(x, -y, 0.0, 1.0);",
    "  vUv = aPos;",
    "  vLocal = local;",
    "  vT = t;",
    "  vStretch = 1.0 + 3.0 * uPush * t * t / (1.0 - uStart);",
    "}"
  ].join("\n");

  var FRAGMENT = [
    "#version 300 es",
    "precision highp float;",
    "in vec2 vUv;",
    "in vec2 vLocal;",
    "in float vT;",
    "in float vStretch;",
    "uniform sampler2D uImage;",
    "uniform vec2 uImageSize;",
    "uniform vec2 uCard;",
    "uniform float uScale;",
    "uniform float uRadius;",
    "uniform float uPx;",
    "uniform float uSmearBlur;",
    "out vec4 outColor;",
    COVER_GLSL,
    "void main() {",
    "  vec2 uv = cover(vUv, uCard, uImageSize);",
    "  float blur = clamp((vStretch - 1.0) * 0.014, 0.0, 0.2) * uSmearBlur;",
    "  vec2 dx = dFdx(uv);",
    "  vec2 dy = dFdy(uv);",
    "  float autoLod = max(0.0, log2(max(length(dx * uImageSize), length(dy * uImageSize))));",
    "  vec3 c;",
    "  if (blur > 0.0006) {",
    "    c = vec3(0.0);",
    "    float total = 0.0;",
    "    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;",
    "    float lod = max(autoLod, log2(blur * uImageSize.x / 15.0) - 1.0);",
    "    for (int k = 0; k < 16; k++) {",
    "      float f = (float(k) + jitter) / 15.0 - 0.5;",
    "      float wgt = 1.0 - abs(f);",
    "      c += textureLod(uImage, uv + vec2(f * blur, 0.0), lod).rgb * wgt;",
    "      total += wgt;",
    "    }",
    "    c /= total;",
    "  } else {",
    "    c = textureGrad(uImage, uv, dx, dy).rgb;",
    "  }",
    "  float l = dot(c, vec3(0.299, 0.587, 0.114));",
    "  c = mix(vec3(l), c, 1.0 + 0.4 * min(vT, 1.0));",
    "  vec2 q = abs(vLocal) - (uCard * uScale * 0.5 - uRadius);",
    "  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;",
    "  float w = 1.0 / uPx + vT * vT * 70.0;",
    "  float a = clamp((0.5 / uPx - d) / w, 0.0, 1.0);",
    "  outColor = vec4(c * a, a);",
    "}"
  ].join("\n");

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function getGL(canvas) {
    return canvas.getContext("webgl2", {
      antialias: true,
      alpha: true,
      premultipliedAlpha: true,
      powerPreference: "high-performance"
    });
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function compile(gl, vertex, fragment) {
    function shader(type, source) {
      var s = gl.createShader(type);
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) {
        console.error(gl.getShaderInfoLog(s));
      }
      return s;
    }
    var program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
      console.error(gl.getProgramInfoLog(program));
    }
    var cache = new Map();
    return {
      program: program,
      u: function (name) {
        if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
        return cache.get(name);
      }
    };
  }

  function planeVertices(columns, rows) {
    var out = [];
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < columns; x++) {
        var x0 = x / columns, y0 = y / rows, x1 = (x + 1) / columns, y1 = (y + 1) / rows;
        out.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1);
      }
    }
    return new Float32Array(out);
  }

  function loadPhoto(gl, src, onReady) {
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    var photo = { tex: tex, w: 1, h: 1, ready: false, img: new Image() };
    photo.img.crossOrigin = "anonymous";
    photo.img.decoding = "async";
    photo.img.onload = function () {
      var img = photo.img;
      var finish = function () {
        if (gl.isContextLost() || !img.onload) return;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        photo.w = img.naturalWidth || 1;
        photo.h = img.naturalHeight || 1;
        photo.ready = true;
        onReady();
      };
      if (typeof img.decode === "function") {
        img.decode().catch(function () {}).then(finish);
      } else {
        finish();
      }
    };
    photo.img.src = src;
    return photo;
  }

  function disposePhoto(gl, photo) {
    photo.img.onload = null;
    gl.deleteTexture(photo.tex);
  }

  function fitCanvas(canvas, maxDpr) {
    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr || 2);
    var w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    var h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width === w && canvas.height === h) return false;
    canvas.width = w;
    canvas.height = h;
    return true;
  }

  function frameLoop(el, frame) {
    var raf = 0;
    var last = 0;
    var onScreen = true;
    function tick(now) {
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      raf = frame(dt, now) && onScreen && !document.hidden ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    }
    function wake() {
      if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(tick);
    }
    var io = new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      wake();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", wake);
    return {
      wake: wake,
      stop: function () {
        cancelAnimationFrame(raf);
        io.disconnect();
        document.removeEventListener("visibilitychange", wake);
      }
    };
  }

  function watchContext(canvas, onRestore) {
    function lost(e) { e.preventDefault(); }
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", onRestore);
    return function () {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", onRestore);
    };
  }

  function resolveAssetSrc(imgEl) {
    var raw = imgEl.getAttribute("src") || imgEl.currentSrc || "";
    try {
      var u = new URL(raw, window.location.origin);
      if (u.pathname === "/_next/image" && u.searchParams.has("url")) {
        return u.searchParams.get("url");
      }
    } catch (e) {}
    return raw;
  }

  /** Computes the live scroll progress (0..1) of #craft from its rect, matching ScrollTrigger's top-top to bottom-bottom range. */
  function readSectionProgress(section) {
    var rect = section.getBoundingClientRect();
    var range = Math.max(1, section.offsetHeight - window.innerHeight);
    var p = clamp(-rect.top / range, 0, 1);
    return p;
  }

  function injectStyles() {
    if (document.getElementById("smear-carousel-styles")) return;
    var style = document.createElement("style");
    style.id = "smear-carousel-styles";
    style.textContent = [
      "@keyframes smear-title{from{transform:translateY(100%)}}",
      "@keyframes smear-caption{from{opacity:0;transform:translateY(6px)}}",
      /* Keep source list hidden without breaking React reconciliation */
      ".craft-reel[data-smear-source]{visibility:hidden!important;pointer-events:none!important;opacity:0!important;position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important}",
      /* Compact vertical header clearance inside #craft ONLY so the SmearCarousel can render large & prominent like the 21st.dev reference */
      "#craft[data-smear-active] .craft-hero{top:calc(var(--nav-h,4.5rem) + .25svh);height:auto;min-height:0;gap:clamp(.4rem,1.2svh,.85rem);padding-top:clamp(.25rem,1svh,.75rem);transform-origin:50% 0%;transform:scale(calc(.72 + var(--c,0) * .28))}",
      "#craft[data-smear-active] .craft-title{font-size:clamp(2.2rem,min(5.6vw,8.2svh),5.2rem);line-height:.94}",
      "#craft[data-smear-active] .craft-lede{max-width:34rem;font-size:clamp(.875rem,1.05vw,1rem);line-height:1.3}",
      /* Large, tall SmearCarousel stage occupying the majority of the viewport below the heading */
      ".smear-carousel-host{position:absolute;left:0;right:0;top:clamp(14.5rem,30svh,21rem);bottom:0;overflow:hidden;outline:none;user-select:none;-webkit-user-select:none;--show:clamp(0,calc((var(--p,0) - .42) / .08),1);opacity:var(--show);transform:translate3d(0,calc((1 - var(--show)) * 16svh),0);z-index:2}",
      ".smear-carousel-canvas{position:absolute;left:0;right:0;top:0;bottom:3.75rem;width:100%;height:calc(100% - 3.75rem);display:block;cursor:grab;touch-action:pan-y}",
      ".smear-carousel-canvas:active{cursor:grabbing}",
      ".smear-carousel-meta{pointer-events:none;position:absolute;left:0;right:0;bottom:clamp(.75rem,2svh,1.35rem);display:flex;flex-direction:column;align-items:center;padding-inline:1.5rem;text-align:center;color:inherit}",
      ".smear-carousel-caption-wrap{overflow:hidden;max-width:38rem}",
      ".smear-carousel-caption{font-size:clamp(.75rem,.95vw,.875rem);line-height:1.35;opacity:.65;animation:smear-caption .7s ease both;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:36rem}",
      ".smear-carousel-counter{margin:.3rem 0 0;font-family:var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:.75rem;font-variant-numeric:tabular-nums;opacity:.55;letter-spacing:.06em}",
      ".smear-carousel-plain{display:flex;scroll-snap-type:x mandatory;align-items:center;gap:1.25rem;overflow-x:auto;padding-inline:8vw;height:100%}",
      ".smear-carousel-plain figure{width:min(78vw,32rem);flex:0 0 auto;scroll-snap-align:center;margin:0}",
      ".smear-carousel-plain img{aspect-ratio:1/1;width:100%;object-fit:cover;display:block;border-radius:14px}",
      ".smear-carousel-plain figcaption{margin-top:.75rem;font-size:.875rem;opacity:.65}",
      "@media (max-width:1024px){",
      "  #craft[data-smear-active] .craft-hero{top:calc(var(--nav-h,4.5rem) + .5svh)}",
      "  .smear-carousel-host{top:clamp(15.5rem,31svh,21rem);bottom:3.25rem}",
      "  .smear-carousel-canvas{bottom:3.75rem;height:calc(100% - 3.75rem)}",
      "  .smear-carousel-meta{bottom:.35rem;padding-inline:1rem}",
      "  .smear-carousel-caption{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}",
      "}",
      "@media (max-width:640px){",
      "  #craft[data-smear-active] .craft-title{font-size:clamp(2.1rem,10vw,3.1rem)}",
      "  .smear-carousel-host{top:clamp(16rem,33svh,19.5rem);bottom:3.5rem}",
      "  .smear-carousel-canvas{bottom:4rem;height:calc(100% - 4rem)}",
      "  .smear-carousel-meta{bottom:.15rem;padding-inline:1rem}",
      "}",
      "@media (prefers-reduced-motion:reduce){",
      "  #craft[data-smear-active] .craft-hero{position:relative!important;top:auto!important;transform:none!important}",
      "  .smear-carousel-host{position:relative!important;top:auto!important;bottom:auto!important;opacity:1!important;transform:none!important;margin-top:2.5rem;padding-bottom:2rem}",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function mount() {
    var section = document.getElementById("craft");
    if (!section) return;
    var clean = section.querySelector(".craft-clean");
    var reel = section.querySelector("ul.craft-reel");
    if (!clean || !reel) return;
    if (section.querySelector("[data-smear-carousel]")) return;

    var imgEls = Array.prototype.slice.call(reel.querySelectorAll("li img"));
    if (!imgEls.length) return;

    var items = imgEls.map(function (img) {
      return {
        src: resolveAssetSrc(img),
        alt: img.getAttribute("alt") || ""
      };
    });

    injectStyles();
    section.setAttribute("data-smear-active", "true");
    reel.setAttribute("data-smear-source", "true");

    // Supplied 21st.dev SmearCarousel default parameters
    var settings = { smear: 0.35, flare: 0.4, depth: 0, spacing: 1.1, radius: 14 };

    var host = document.createElement("div");
    host.setAttribute("data-smear-carousel", "true");
    host.setAttribute("role", "region");
    host.setAttribute("aria-roledescription", "carousel");
    host.setAttribute("aria-label", reel.getAttribute("aria-label") || "Project mockups");
    host.tabIndex = 0;
    host.className = "smear-carousel-host";

    var canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "smear-carousel-canvas";

    var gl = !prefersReducedMotion() ? getGL(canvas) : null;

    if (!gl) {
      host.className = "smear-carousel-host smear-carousel-plain";
      items.forEach(function (it) {
        var fig = document.createElement("figure");
        var img = document.createElement("img");
        img.src = it.src;
        img.alt = it.alt;
        img.loading = "lazy";
        img.decoding = "async";
        fig.appendChild(img);
        if (it.alt) {
          var cap = document.createElement("figcaption");
          cap.textContent = it.alt;
          fig.appendChild(cap);
        }
        host.appendChild(fig);
      });
      clean.appendChild(host);
      return;
    }

    host.appendChild(canvas);

    // Screen-reader list of items
    var srList = document.createElement("ul");
    srList.className = "sr-only";
    host.appendChild(srList);

    // Caption + counter under the middle card
    var meta = document.createElement("div");
    meta.className = "smear-carousel-meta";
    var live = document.createElement("div");
    live.setAttribute("aria-live", "polite");
    live.className = "smear-carousel-caption-wrap";
    var srStatus = document.createElement("p");
    srStatus.className = "sr-only";
    var captionEl = document.createElement("p");
    captionEl.setAttribute("aria-hidden", "true");
    captionEl.className = "smear-carousel-caption";
    live.appendChild(srStatus);
    live.appendChild(captionEl);
    var counterEl = document.createElement("p");
    counterEl.setAttribute("data-smear-counter", "true");
    counterEl.className = "smear-carousel-counter";
    meta.appendChild(live);
    meta.appendChild(counterEl);
    host.appendChild(meta);

    clean.appendChild(host);

    var n = items.length;
    var slots = n * Math.ceil(9 / n);
    var engine = { step: function () {}, go: function () {} };

    function updateMeta(index) {
      var item = items[index];
      srStatus.textContent = item.alt + ", " + (index + 1) + " of " + n;
      captionEl.textContent = item.alt;
      captionEl.style.animation = "none";
      void captionEl.offsetWidth;
      captionEl.style.animation = "";
      counterEl.textContent = String(index + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
    }
    updateMeta(0);

    items.forEach(function (it, i) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Show " + it.alt;
      btn.addEventListener("click", function () { engine.go(i); });
      li.appendChild(btn);
      srList.appendChild(li);
    });

    var cleanupCurrent = null;

    function initGL() {
      if (cleanupCurrent) cleanupCurrent();
      var glCtx = getGL(canvas);
      if (!glCtx) return;

      var program = compile(glCtx, VERTEX, FRAGMENT);
      var plane = planeVertices(COLUMNS, ROWS);
      var vao = glCtx.createVertexArray();
      glCtx.bindVertexArray(vao);
      var buffer = glCtx.createBuffer();
      glCtx.bindBuffer(glCtx.ARRAY_BUFFER, buffer);
      glCtx.bufferData(glCtx.ARRAY_BUFFER, plane, glCtx.STATIC_DRAW);
      var aPos = glCtx.getAttribLocation(program.program, "aPos");
      glCtx.enableVertexAttribArray(aPos);
      glCtx.vertexAttribPointer(aPos, 2, glCtx.FLOAT, false, 0, 0);
      glCtx.bindVertexArray(null);

      var wake = function () {};
      function warm(photo) {
        if (glCtx.isContextLost()) return;
        glCtx.useProgram(program.program);
        glCtx.bindVertexArray(vao);
        glCtx.viewport(0, 0, 1, 1);
        glCtx.activeTexture(glCtx.TEXTURE0);
        glCtx.bindTexture(glCtx.TEXTURE_2D, photo.tex);
        glCtx.drawArrays(glCtx.TRIANGLES, 0, 3);
        glCtx.bindVertexArray(null);
        wake();
      }

      var photos = items.map(function (it) {
        var p = loadPhoto(glCtx, it.src, function () { warm(p); });
        return p;
      });

      // Scroll-driven position (0..n-1 across p=0.50..1.00) + supplementary manual offset
      var scrollPos = 0;
      var manualOffset = 0;
      var row = { pos: 0, target: 0, vel: 0 };
      var drag = null;
      var wheelSnap = 0;
      var view = { w: 1, h: 1, dpr: 1 };
      var shown = 0;

      function syncScrollPos() {
        var p = readSectionProgress(section);
        // Rest card 01 dead-center at p<=0.52, glide continuously through all 9 cards (0..n-1) across 0.52..0.96,
        // and rest card 09 dead-center at p>=0.96 before exiting the pinned section.
        var r = clamp((p - 0.52) / 0.44, 0, 1);
        var nextScrollPos = r * (n - 1);
        if (Math.abs(nextScrollPos - scrollPos) > 0.0001) {
          scrollPos = nextScrollPos;
          if (!drag) {
            row.target = scrollPos + manualOffset;
            wake();
          }
        }
      }

      // Initialize immediately to current scroll position
      syncScrollPos();
      row.pos = row.target = scrollPos;

      function measure() {
        // Large, prominent card sizing inspired directly by the supplied 21st.dev SmearCarousel reference screenshot.
        // Uses near-square proportions (~1.04) so cards feel tall & monumental while preserving landscape mockup interfaces.
        var cardH = Math.min(view.h * 0.78, view.w * 0.62);
        if (view.w >= 1024) {
          cardH = Math.min(view.h * 0.80, view.w * 0.30);
        } else if (view.w >= 640) {
          cardH = Math.min(view.h * 0.72, view.w * 0.48);
        } else {
          cardH = Math.min(view.h * 0.66, view.w * 0.62);
        }
        var cardW = cardH * 1.04;
        var pitch = cardW * settings.spacing;
        return {
          cardW: cardW,
          cardH: cardH,
          pitch: pitch,
          start: Math.min(0.85, Math.max(0.3, pitch / (view.w / 2) + 0.1))
        };
      }

      function sink(off) {
        return 1 - settings.depth * 0.55 * Math.exp(-Math.pow(Math.abs(off) - 1, 2) / 0.22);
      }

      function push() {
        return settings.smear * 1.6 + Math.min(1, Math.abs(row.vel) / 7) * 0.7;
      }

      function bend(x, start) {
        var nx = x / (view.w / 2);
        var t = Math.max(0, Math.abs(nx) - start) / (1 - start);
        return { x: Math.sign(nx) * (Math.abs(nx) + push() * Math.pow(t, 3)) * (view.w / 2), t: t };
      }

      function cards() {
        var m = measure();
        var list = [];
        for (var k = 0; k < slots; k++) {
          var off = mod(k - row.pos + slots / 2, slots) - slots / 2;
          var center = off * m.pitch;
          if (Math.abs(center) > view.w * 1.2 + m.cardW) continue;
          var s = sink(off);
          var t = Math.max(0, Math.abs(center / (view.w / 2)) - m.start) / (1 - m.start);
          list.push({ k: k, off: off, center: center, s: s, near: s + t * t });
        }
        return list.sort(function (a, b) { return a.near - b.near; });
      }

      function resize() {
        fitCanvas(canvas, 2);
        view = {
          w: canvas.clientWidth,
          h: canvas.clientHeight,
          dpr: canvas.width / Math.max(1, canvas.clientWidth)
        };
        wake();
      }

      var ro = new ResizeObserver(resize);
      ro.observe(canvas);
      resize();

      function draw() {
        if (glCtx.isContextLost()) return;
        var m = measure();
        glCtx.viewport(0, 0, canvas.width, canvas.height);
        glCtx.clearColor(0, 0, 0, 0);
        glCtx.clear(glCtx.COLOR_BUFFER_BIT);
        glCtx.enable(glCtx.BLEND);
        glCtx.blendFunc(glCtx.ONE, glCtx.ONE_MINUS_SRC_ALPHA);
        glCtx.useProgram(program.program);
        glCtx.bindVertexArray(vao);
        glCtx.uniform2f(program.u("uView"), view.w, view.h);
        glCtx.uniform2f(program.u("uCard"), m.cardW, m.cardH);
        glCtx.uniform1f(program.u("uStart"), m.start);
        glCtx.uniform1f(program.u("uPush"), push());
        glCtx.uniform1f(program.u("uFlare"), settings.flare * 3);
        glCtx.uniform1f(program.u("uRadius"), settings.radius);
        glCtx.uniform1f(program.u("uPx"), view.dpr);
        glCtx.uniform1f(program.u("uSmearBlur"), 0.6 + settings.smear * 0.8);
        glCtx.uniform1i(program.u("uImage"), 0);
        glCtx.activeTexture(glCtx.TEXTURE0);
        var list = cards();
        for (var i = 0; i < list.length; i++) {
          var c = list[i];
          var photo = photos[c.k % n];
          if (!photo.ready) continue;
          glCtx.uniform1f(program.u("uCenter"), c.center);
          glCtx.uniform1f(program.u("uScale"), c.s);
          glCtx.uniform2f(program.u("uImageSize"), photo.w, photo.h);
          glCtx.bindTexture(glCtx.TEXTURE_2D, photo.tex);
          glCtx.drawArrays(glCtx.TRIANGLES, 0, plane.length / 2);
        }
        glCtx.bindVertexArray(null);
      }

      function frame(dt, now) {
        syncScrollPos();
        if (wheelSnap && now > wheelSnap) {
          var snapped = Math.round(row.target);
          manualOffset = snapped - scrollPos;
          row.target = snapped;
          wheelSnap = 0;
        }
        if (!drag) {
          var k = 70;
          var acc = k * (row.target - row.pos) - 2 * Math.sqrt(k) * row.vel;
          row.vel += acc * dt;
          row.pos += row.vel * dt;
        }
        var settled = !drag && !wheelSnap && Math.abs(row.target - row.pos) < 0.0004 && Math.abs(row.vel) < 0.002;
        if (settled) {
          row.pos = row.target;
          row.vel = 0;
        }
        var index = mod(Math.round(row.pos), slots) % n;
        if (index !== shown) {
          shown = index;
          updateMeta(index);
        }
        draw();
        return !settled;
      }

      var loop = frameLoop(host, frame);
      wake = loop.wake;
      wake();

      function onScroll() {
        syncScrollPos();
      }
      window.addEventListener("scroll", onScroll, { passive: true });

      engine.step = function (dir) {
        var next = Math.round(row.target) + dir;
        manualOffset = next - scrollPos;
        row.target = next;
        wake();
      };
      engine.go = function (index) {
        var here = Math.round(row.target);
        var best = Infinity;
        for (var k = 0; k < slots; k++) {
          if (k % n !== index) continue;
          var off = mod(k - here + slots / 2, slots) - slots / 2;
          if (Math.abs(off) < Math.abs(best)) best = off;
        }
        var next = here + best;
        manualOffset = next - scrollPos;
        row.target = next;
        wake();
      };

      function localX(e) {
        return e.clientX - canvas.getBoundingClientRect().left - view.w / 2;
      }

      function onDown(e) {
        if (e.button !== 0) return;
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
        drag = { x: e.clientX, t: performance.now(), moved: 0, id: e.pointerId };
        row.vel = 0;
        wake();
      }

      function onMove(e) {
        if (!drag || e.pointerId !== drag.id) return;
        var now = performance.now();
        var dt = Math.max(1, now - drag.t) / 1000;
        var dx = e.clientX - drag.x;
        var d = -dx / measure().pitch;
        row.pos += d;
        row.target = row.pos;
        manualOffset = row.pos - scrollPos;
        row.vel = row.vel * 0.5 + (d / dt) * 0.5;
        drag.moved += Math.abs(dx);
        drag.x = e.clientX;
        drag.t = now;
        wake();
      }

      function onUp(e) {
        if (!drag || e.pointerId !== drag.id) return;
        var click = drag.moved < 6;
        if (performance.now() - drag.t > 90) row.vel = 0;
        drag = null;
        var next;
        if (click) {
          var m = measure();
          var x = localX(e);
          var y = e.clientY - canvas.getBoundingClientRect().top - view.h / 2;
          var hit = cards().reverse().find(function (c) {
            var left = bend(c.center - (m.cardW * c.s) / 2, m.start).x;
            var right = bend(c.center + (m.cardW * c.s) / 2, m.start).x;
            var t = bend(c.center, m.start).t;
            return x >= Math.min(left, right) && x <= Math.max(left, right) && Math.abs(y) <= ((m.cardH * c.s) / 2) * (1 + settings.flare * 3 * t * t);
          });
          next = Math.round(row.pos) + (hit ? Math.round(hit.off) : 0);
        } else {
          next = Math.round(row.pos + row.vel * 0.32);
        }
        manualOffset = next - scrollPos;
        row.target = next;
        wake();
      }

      function onWheel(e) {
        // Horizontal gestures steer the carousel; vertical scrolling always flows freely to move the page + scroll-driven progress.
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        var delta = e.deltaX;
        if (!delta) return;
        e.preventDefault();
        var next = row.target + (delta * (e.deltaMode === 1 ? 16 : 1)) / measure().pitch;
        manualOffset = next - scrollPos;
        row.target = next;
        wheelSnap = performance.now() + 160;
        wake();
      }

      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerup", onUp);
      canvas.addEventListener("pointercancel", onUp);
      canvas.addEventListener("wheel", onWheel, { passive: false });

      var unwatch = watchContext(canvas, function () { initGL(); });

      cleanupCurrent = function () {
        loop.stop();
        ro.disconnect();
        unwatch();
        window.removeEventListener("scroll", onScroll);
        canvas.removeEventListener("pointerdown", onDown);
        canvas.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerup", onUp);
        canvas.removeEventListener("pointercancel", onUp);
        canvas.removeEventListener("wheel", onWheel);
        photos.forEach(function (p) { disposePhoto(glCtx, p); });
        glCtx.deleteBuffer(buffer);
        glCtx.deleteVertexArray(vao);
        glCtx.deleteProgram(program.program);
      };
    }

    host.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") engine.step(1);
      if (e.key === "ArrowLeft") engine.step(-1);
    });

    initGL();
  }

  var started = false;
  var gateObserver = null;

  function isAppCommitted() {
    var st = document.getElementById("statement");
    return !!(st && st.hasAttribute("data-portal"));
  }

  function startOnce() {
    if (started) return;
    started = true;
    if (gateObserver) {
      gateObserver.disconnect();
      gateObserver = null;
    }
    mount();
    var observer = new MutationObserver(function () {
      if (document.getElementById("craft") && !document.querySelector("[data-smear-carousel]")) {
        mount();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function schedule() {
    if (started) return;
    if (isAppCommitted()) {
      window.setTimeout(startOnce, 0);
      return;
    }
    if (window.MutationObserver && !gateObserver) {
      var st = document.getElementById("statement");
      gateObserver = new MutationObserver(function () {
        if (isAppCommitted()) {
          window.setTimeout(startOnce, 0);
        }
      });
      gateObserver.observe(st || document.documentElement, {
        attributes: true,
        attributeFilter: ["data-portal"],
        subtree: !st
      });
    }
  }

  if (document.readyState === "complete") {
    schedule();
  } else {
    window.addEventListener("load", schedule, { once: true });
  }
})();

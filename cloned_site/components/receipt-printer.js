/**
 * ReceiptPrinter — Vanilla JS port of the supplied thermal receipt printer component.
 * Preserves top-down printer geometry, zigzag tear bar, WebAudio stepper motor/rip SFX,
 * continuous paper-feed reveal, pull-to-tear physics, and browser print support.
 * Wired to live /services/* inquiry form payloads (window.__lastServiceInquiry).
 */
(function () {
  "use strict";

  var audio = null;
  var master = null;
  var muted = false;

  function ac() {
    if (!audio) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audio = new Ctx();
    }
    return audio;
  }

  function globalOut() {
    var c = ac();
    if (!c) return null;
    if (!master) {
      master = c.createGain();
      master.gain.value = muted ? 0 : 1;
      master.connect(c.destination);
    }
    return master;
  }

  function tone(freq, dur, opts) {
    var c = ac();
    var out = globalOut();
    if (!c || !out) return;
    opts = opts || {};
    var t = c.currentTime + (opts.at || 0);
    var osc = c.createOscillator();
    var g = c.createGain();
    osc.type = opts.type || "sine";
    osc.frequency.setValueAtTime(freq, t);
    if (opts.to) osc.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(opts.gain || 0.12, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(out);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function noise(dur, opts) {
    var c = ac();
    var out = globalOut();
    if (!c || !out) return;
    opts = opts || {};
    var t = c.currentTime + (opts.at || 0);
    var buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    var src = c.createBufferSource();
    src.buffer = buf;
    var f = c.createBiquadFilter();
    f.type = opts.type || "lowpass";
    f.frequency.value = opts.freq || 800;
    var g = c.createGain();
    g.gain.setValueAtTime(opts.gain || 0.25, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(out);
    src.start(t);
  }

  var sfx = {
    unlock: function () {
      var c = ac();
      if (c && c.state === "suspended") c.resume().catch(function () {});
    },
    button: function () {
      noise(0.02, { freq: 1300, type: "bandpass", gain: 0.5 });
      tone(230, 0.05, { gain: 0.08, to: 160 });
    },
    feed: function (dur) {
      var c = ac();
      var gOut = globalOut();
      if (!c || !gOut) return function () {};
      var t = c.currentTime;
      var out = c.createGain();
      out.gain.setValueAtTime(0.0001, t);
      out.gain.exponentialRampToValueAtTime(0.055, t + 0.06);
      out.gain.setValueAtTime(0.055, t + Math.max(0.07, dur - 0.1));
      out.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      out.connect(gOut);

      var chop = c.createGain();
      chop.gain.value = 0.58;
      var lfo = c.createOscillator();
      lfo.type = "square";
      lfo.frequency.value = 34;
      var depth = c.createGain();
      depth.gain.value = 0.42;
      lfo.connect(depth).connect(chop.gain);
      chop.connect(out);

      var motor = c.createOscillator();
      motor.type = "sawtooth";
      motor.frequency.setValueAtTime(290, t);
      motor.frequency.linearRampToValueAtTime(320, t + dur);
      var body = c.createBiquadFilter();
      body.type = "bandpass";
      body.frequency.value = 1300;
      body.Q.value = 1.4;
      motor.connect(body).connect(chop);

      var buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      var hiss = c.createBufferSource();
      hiss.buffer = buf;
      var air = c.createBiquadFilter();
      air.type = "bandpass";
      air.frequency.value = 5200;
      air.Q.value = 0.8;
      var hissGain = c.createGain();
      hissGain.gain.value = 0.35;
      hiss.connect(air).connect(hissGain).connect(chop);

      [lfo, motor, hiss].forEach(function (n) {
        n.start(t);
        n.stop(t + dur + 0.05);
      });
      return function () {
        var now = c.currentTime;
        out.gain.cancelScheduledValues(now);
        out.gain.setValueAtTime(Math.max(out.gain.value, 0.0001), now);
        out.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      };
    },
    done: function () {
      tone(1568, 0.09, { gain: 0.03 });
      tone(2093, 0.14, { at: 0.08, gain: 0.025 });
    },
    rip: function () {
      for (var i = 0; i < 12; i++) {
        noise(0.018 + Math.random() * 0.02, {
          at: i * 0.02 + Math.random() * 0.01,
          freq: 2200 + Math.random() * 3000,
          type: "highpass",
          gain: 0.25 + Math.random() * 0.3,
        });
      }
    },
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDate(iso) {
    var d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    return d.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function buildBarcodeHtml(seedStr) {
    var seed = 0;
    for (var s = 0; s < seedStr.length; s++) seed = (seed * 31 + seedStr.charCodeAt(s)) | 0;
    var out = "";
    for (var i = 0; i < 42; i++) {
      var w = ((Math.abs(seed * (i + 7) + i * i * 13) % 3) + 1) * 1.3;
      var op = i % 5 === 0 ? 0.85 : 1;
      out += '<span style="width:calc(var(--u) * ' + w.toFixed(2) + ');opacity:' + op + '"></span>';
    }
    return out;
  }

  function buildReceiptHtml(payload, isFirst) {
    var ref = payload.referenceId || "SVC-GEN-0000000";
    var dateStr = formatDate(payload.submittedAt);
    var reqs =
      payload.selectedRequirements && payload.selectedRequirements.length
        ? payload.selectedRequirements.join(", ")
        : "None selected";
    var company = payload.company ? payload.company : "Not provided";
    var budget = payload.estimatedBudget || "Not decided yet";
    var timeline = payload.expectedTimeline || "Flexible";
    var statusText =
      payload.deliveryStatus === "sent"
        ? "INQUIRY RECEIVED"
        : "LOCAL RECORD — NOT SENT";
    var noteText =
      payload.deliveryStatus === "sent"
        ? "Thank you for your inquiry.<br/>Your project details have been<br/>recorded successfully."
        : "Thank you for your inquiry.<br/>Details recorded locally only.<br/>Backend submission not connected.";

    return (
      '<div class="rp-paper" data-rp-paper>' +
        '<div class="rp-paper-ink">' +
          '<div class="rp-center">' +
            '<div class="rp-store">ANJAN &mdash; PROJECT INQUIRY</div>' +
            '<div class="rp-double-rule">========================</div>' +
          '</div>' +
          '<div class="rp-rule"></div>' +
          '<div class="rp-row"><span class="rp-row-k">REFERENCE:</span><span class="rp-row-v">' + esc(ref) + '</span></div>' +
          '<div class="rp-row"><span class="rp-row-k">DATE:</span><span class="rp-row-v">' + esc(dateStr) + '</span></div>' +
          '<div class="rp-rule"></div>' +
          '<div class="rp-field"><span class="rp-field-label">SERVICE:</span>' + esc(payload.serviceName || "Service Inquiry") + '</div>' +
          '<div class="rp-field">' +
            '<span class="rp-field-label">CLIENT DETAILS:</span>' +
            '<div class="rp-row"><span class="rp-row-k">Name:</span><span class="rp-row-v">' + esc(payload.fullName || "-") + '</span></div>' +
            '<div class="rp-row"><span class="rp-row-k">Email:</span><span class="rp-row-v">' + esc(payload.email || "-") + '</span></div>' +
            '<div class="rp-row"><span class="rp-row-k">Company:</span><span class="rp-row-v">' + esc(company) + '</span></div>' +
          '</div>' +
          '<div class="rp-field"><span class="rp-field-label">PROJECT:</span>' + esc(payload.projectDescription || "-") + '</div>' +
          '<div class="rp-field"><span class="rp-field-label">REQUIREMENTS:</span>' + esc(reqs) + '</div>' +
          '<div class="rp-row"><span class="rp-row-k">BUDGET:</span><span class="rp-row-v">' + esc(budget) + '</span></div>' +
          '<div class="rp-row"><span class="rp-row-k">TIMELINE:</span><span class="rp-row-v">' + esc(timeline) + '</span></div>' +
          '<div class="rp-rule"></div>' +
          '<div class="rp-status">STATUS: ' + esc(statusText) + '</div>' +
          '<div class="rp-rule"></div>' +
          '<div class="rp-body-copy">' + noteText + '</div>' +
          '<div class="rp-barcode">' + buildBarcodeHtml(ref) + '</div>' +
          '<div class="rp-barcode-text">' + esc(ref) + '</div>' +
          '<div class="rp-end">ANJAN PORTFOLIO</div>' +
          '<div class="rp-end-sub">END OF RECEIPT</div>' +
        '</div>' +
        (isFirst ? '<div class="rp-paper-curl" aria-hidden="true"></div>' : '') +
      '</div>'
    );
  }

  var state = {
    overlay: null,
    stripHandle: null,
    stripInner: null,
    lip: null,
    led: null,
    printBtn: null,
    hint: null,
    soundBtn: null,
    stage: null,
    phase: "idle",
    hasStrip: false,
    lastPayload: null,
    stopFeedFn: null,
    feedRaf: 0,
  };

  function setPhase(phase) {
    state.phase = phase;
    if (state.led) state.led.classList.toggle("is-printing", phase === "printing");
    if (state.hint) {
      state.hint.textContent =
        phase === "printing"
          ? "Printing… press print to stop"
          : state.hasStrip
            ? "Pull to tear it off, or print another"
            : "Press print";
    }
  }

  function updateSoundIcon() {
    if (!state.soundBtn) return;
    state.soundBtn.setAttribute("aria-pressed", muted ? "true" : "false");
    state.soundBtn.setAttribute("aria-label", muted ? "Turn sound on" : "Turn sound off");
    state.soundBtn.innerHTML = muted
      ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m22 9-6 6M16 9l6 6"/></svg>'
      : '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  }

  function stopFeed() {
    if (state.feedRaf) {
      cancelAnimationFrame(state.feedRaf);
      state.feedRaf = 0;
    }
    if (state.stopFeedFn) {
      state.stopFeedFn();
      state.stopFeedFn = null;
    }
    setPhase("stopped");
  }

  function tearOff(vx, vy, px, py) {
    if (!state.hasStrip || !state.stripInner) return;
    stopFeed();
    sfx.rip();

    var fly = document.createElement("div");
    fly.className = "rp-flying";
    fly.innerHTML = state.stripInner.innerHTML;
    var startRot = px * 0.04;
    fly.style.transform = "translate3d(" + px + "px," + py + "px,0) rotate(" + startRot + "deg)";
    state.stage.appendChild(fly);

    var endX = px + vx * 0.55;
    var endY = py + vy * 0.55 - 120;
    var endRot = startRot + vx * 0.03 + (vx >= 0 ? 14 : -14);
    requestAnimationFrame(function () {
      fly.style.transition = "transform 850ms cubic-bezier(0.2, 0.7, 0.3, 1), opacity 850ms ease-in";
      fly.style.transform = "translate3d(" + endX + "px," + endY + "px,0) rotate(" + endRot + "deg)";
      fly.style.opacity = "0";
    });
    setTimeout(function () { fly.remove(); }, 920);

    state.stripInner.innerHTML = "";
    state.stripHandle.style.transform = "";
    state.hasStrip = false;
    if (state.lip) state.lip.hidden = false;
    setPhase("idle");
  }

  function printOne(payload) {
    if (!payload) return;
    state.lastPayload = payload;
    stopFeed();

    var seg = document.createElement("div");
    seg.className = "rp-segment";
    seg.style.height = "0px";
    seg.innerHTML = buildReceiptHtml(payload, !state.hasStrip);
    state.stripInner.appendChild(seg);
    state.hasStrip = true;
    if (state.lip) state.lip.hidden = true;
    setPhase("printing");

    var paperEl = seg.firstElementChild;
    var fullH = paperEl ? paperEl.offsetHeight : 520;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      seg.style.height = fullH + "px";
      setPhase("stopped");
      return;
    }

    var dur = 2.6;
    var stopSound = sfx.feed(dur);
    state.stopFeedFn = stopSound;
    var t0 = performance.now();

    function step(now) {
      var u = Math.min(1, (now - t0) / (dur * 1000));
      // Ease off the line smoothly, feed steadily, settle cleanly
      var eased = u < 0.2 ? 2.5 * u * u : 1 - Math.pow(1 - u, 1.8) * 0.9;
      eased = Math.min(1, Math.max(0, eased));
      seg.style.height = (fullH * eased).toFixed(1) + "px";
      if (u < 1) {
        state.feedRaf = requestAnimationFrame(step);
      } else {
        seg.style.height = "auto";
        state.feedRaf = 0;
        state.stopFeedFn = null;
        setPhase("stopped");
        sfx.done();
      }
    }
    state.feedRaf = requestAnimationFrame(step);
  }

  function buildDom() {
    if (state.overlay) return;
    var overlay = document.createElement("div");
    overlay.className = "rp-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Inquiry receipt printer");
    overlay.innerHTML =
      '<div class="rp-grain" aria-hidden="true"></div>' +
      '<div class="rp-topbar">' +
        '<button type="button" class="rp-icon-btn rp-icon-btn--primary" data-rp-browser-print>Print Receipt</button>' +
        '<button type="button" class="rp-icon-btn rp-icon-btn--sq" data-rp-close aria-label="Close receipt printer">' +
          '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>' +
        '</button>' +
      '</div>' +
      '<button type="button" class="rp-sound-btn" data-rp-sound aria-label="Turn sound off" aria-pressed="false"></button>' +
      '<div class="rp-stage">' +
        '<div class="rp-slot-clip">' +
          '<div class="rp-strip-handle" role="button" tabindex="0" aria-label="Receipt. Pull it, or press Enter, to tear it off.">' +
            '<div class="rp-strip-shadow" data-rp-strip></div>' +
          '</div>' +
        '</div>' +
        '<div class="rp-printer">' +
          '<div class="rp-body"></div>' +
          '<div class="rp-seam"></div>' +
          '<div class="rp-slot"></div>' +
          '<div class="rp-lip" data-rp-lip></div>' +
          '<span class="rp-led" data-rp-led aria-hidden="true"></span>' +
          '<button type="button" class="rp-print-btn" data-rp-print aria-label="Print receipt"><span class="rp-print-cap">PRINT</span></button>' +
          '<span class="rp-brand-mark" aria-hidden="true">Anjan</span>' +
        '</div>' +
        '<div class="rp-tear-bar" aria-hidden="true"></div>' +
        '<p class="rp-hint" data-rp-hint aria-live="polite">Press print</p>' +
      '</div>';

    document.body.appendChild(overlay);
    state.overlay = overlay;
    state.stage = overlay.querySelector(".rp-stage");
    state.stripHandle = overlay.querySelector(".rp-strip-handle");
    state.stripInner = overlay.querySelector("[data-rp-strip]");
    state.lip = overlay.querySelector("[data-rp-lip]");
    state.led = overlay.querySelector("[data-rp-led]");
    state.printBtn = overlay.querySelector("[data-rp-print]");
    state.hint = overlay.querySelector("[data-rp-hint]");
    state.soundBtn = overlay.querySelector("[data-rp-sound]");
    updateSoundIcon();

    overlay.querySelector("[data-rp-close]").addEventListener("click", close);
    overlay.querySelector("[data-rp-browser-print]").addEventListener("click", function () {
      window.print();
    });
    state.soundBtn.addEventListener("click", function () {
      muted = !muted;
      if (master) master.gain.value = muted ? 0 : 1;
      updateSoundIcon();
      if (!muted) { sfx.unlock(); sfx.button(); }
    });
    state.printBtn.addEventListener("click", function () {
      sfx.unlock();
      sfx.button();
      state.printBtn.classList.add("is-pressed");
      setTimeout(function () { state.printBtn.classList.remove("is-pressed"); }, 140);
      if (state.phase === "printing") stopFeed();
      else if (state.lastPayload) setTimeout(function () { printOne(state.lastPayload); }, 160);
    });

    // Pull-to-tear interaction
    var drag = null;
    state.stripHandle.addEventListener("pointerdown", function (e) {
      if (!state.hasStrip) return;
      sfx.unlock();
      try { state.stripHandle.setPointerCapture(e.pointerId); } catch (_) {}
      drag = { x0: e.clientX, y0: e.clientY, lx: e.clientX, ly: e.clientY, lt: e.timeStamp, vx: 0, vy: 0 };
      state.stripHandle.style.transition = "none";
    });
    state.stripHandle.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dt = Math.max(1, e.timeStamp - drag.lt);
      drag.vx = ((e.clientX - drag.lx) / dt) * 1000;
      drag.vy = ((e.clientY - drag.ly) / dt) * 1000;
      drag.lx = e.clientX;
      drag.ly = e.clientY;
      drag.lt = e.timeStamp;
      var dx = e.clientX - drag.x0;
      var dy = Math.min(0, e.clientY - drag.y0);
      var px = dx * 0.3;
      var py = dy * 0.3;
      state.stripHandle.style.transform = "translate3d(" + px + "px," + py + "px,0) rotate(" + (px * 0.04) + "deg)";
      if (Math.hypot(dx, dy) > 80) {
        var vx = drag.vx || dx * 8;
        var vy = Math.min(drag.vy, -300);
        drag = null;
        tearOff(vx, vy, px, py);
      }
    });
    function release() {
      if (!drag) return;
      drag = null;
      state.stripHandle.style.transition = "transform 340ms cubic-bezier(0.22, 1.4, 0.36, 1)";
      state.stripHandle.style.transform = "translate3d(0,0,0) rotate(0deg)";
    }
    state.stripHandle.addEventListener("pointerup", release);
    state.stripHandle.addEventListener("pointercancel", release);
    state.stripHandle.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        tearOff(0, -900, 0, 0);
      }
    });

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) close();
    });
  }

  function openAndPrint(payload) {
    buildDom();
    state.overlay.classList.add("is-open");
    sfx.unlock();
    sfx.button();
    setTimeout(function () { printOne(payload); }, 180);
  }

  function close() {
    if (!state.overlay) return;
    stopFeed();
    state.overlay.classList.remove("is-open");
  }

  window.ReceiptPrinter = {
    openAndPrint: openAndPrint,
    close: close,
  };

  document.addEventListener("service:inquiry", function (e) {
    if (e && e.detail) openAndPrint(e.detail);
  });
})();

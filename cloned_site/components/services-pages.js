/**
 * Shared Services Pages Controller (/services and /services/<slug>)
 * - Scoped Lenis smooth scrolling synchronized to a single GSAP ticker loop
 * - Thomas Monavon-inspired lateral shared-image entry & reverse close transitions
 * - Shared Project Inquiry Form handler with validation, unique reference ID generation,
 *   structured receipt-printer-ready payload, duplicate-submit protection, and honest
 *   backend-not-connected status reporting (no fake success messages).
 */
(function () {
  "use strict";

  var TRANSITION_KEY = "anj_svc_transition";
  var RETURN_KEY = "anj_svc_return";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lenisInstance = null;
  var tickerCallback = null;

  function teardownLenis() {
    if (tickerCallback && window.gsap) {
      window.gsap.ticker.remove(tickerCallback);
      tickerCallback = null;
    }
    if (lenisInstance) {
      try { lenisInstance.destroy(); } catch (_) {}
      lenisInstance = null;
    }
  }

  function initScopedLenis() {
    if (reduced || !window.Lenis || !window.gsap) return;
    teardownLenis();

    lenisInstance = new window.Lenis({
      duration: 1.0,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoRaf: false
    });

    if (window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenisInstance.on("scroll", window.ScrollTrigger.update);
    }

    tickerCallback = function (time) {
      if (lenisInstance) lenisInstance.raf(time * 1000);
    };
    window.gsap.ticker.add(tickerCallback);
    window.gsap.ticker.lagSmoothing(0);
  }

  function consumeOpeningState(currentSlug) {
    try {
      var raw = sessionStorage.getItem(TRANSITION_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || Date.now() - (parsed.ts || 0) > 7000) {
        sessionStorage.removeItem(TRANSITION_KEY);
        return null;
      }
      if (currentSlug && parsed.slug && parsed.slug !== currentSlug) {
        return null;
      }
      sessionStorage.removeItem(TRANSITION_KEY);
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function playEnterAnimation() {
    var gsap = window.gsap;
    var heroImg = document.querySelector(".svc-hero-full-bg img");
    var slug = document.body.getAttribute("data-service-slug") || "";
    var activeIndexAttr = document.body.getAttribute("data-service-index");
    var state = consumeOpeningState(slug);

    if (state && Number.isFinite(state.scrollY)) {
      document.body.dataset.returnScrollY = String(state.scrollY);
    }
    if (state && Number.isFinite(state.activeIndex)) {
      document.body.dataset.returnIndex = String(state.activeIndex);
    } else if (activeIndexAttr !== null) {
      document.body.dataset.returnIndex = activeIndexAttr;
    }

    // Never hide the hero image while JS initializes
    if (heroImg) heroImg.style.opacity = "1";

    if (reduced || !gsap) return;

    // Exact editorial reveal order:
    // 1. Back to Services pill  2. Category label  3. Main heading  4. Subtitle
    var orderedReveal = [
      document.querySelector(".svc-hero-back"),
      document.querySelector(".svc-hero-full-eyebrow"),
      document.querySelector(".svc-hero-full-title"),
      document.querySelector(".svc-hero-full-lede")
    ].filter(Boolean);

    if (!orderedReveal.length) {
      orderedReveal = Array.prototype.slice.call(document.querySelectorAll("[data-svc-reveal]"));
    }

    if (orderedReveal.length) {
      gsap.fromTo(
        orderedReveal,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.15,
          ease: "power3.out",
          clearProps: "transform,opacity"
        }
      );
    }

    // Subtle settle on hero scrim so arrival matches the completed full-bleed FLIP frame seamlessly
    var scrim = document.querySelector(".svc-hero-full-scrim");
    if (state && scrim) {
      gsap.fromTo(
        scrim,
        { opacity: 0.25 },
        { opacity: 1, duration: 0.5, ease: "power2.out", clearProps: "opacity" }
      );
    }
  }

  function setupScrollReveals() {
    if (reduced || !window.gsap || !window.ScrollTrigger) return;
    document.querySelectorAll("[data-svc-scroll-reveal]").forEach(function (el) {
      window.gsap.fromTo(
        el,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        }
      );
    });
  }

  function runCloseTransition(href) {
    var returnIndex = Number(document.body.dataset.returnIndex || 0);
    var returnScrollY = Number(document.body.dataset.returnScrollY || 0);
    var slug = document.body.getAttribute("data-service-slug") || "";

    try {
      sessionStorage.setItem(
        RETURN_KEY,
        JSON.stringify({
          returnFrom: slug,
          activeIndex: Number.isFinite(returnIndex) ? returnIndex : 0,
          scrollY: Number.isFinite(returnScrollY) ? returnScrollY : 0,
          ts: Date.now()
        })
      );
    } catch (_) {}

    var gsap = window.gsap;
    var shell = document.querySelector(".svc-shell");
    if (reduced || !gsap || !shell) {
      window.location.assign(href);
      return;
    }

    gsap.to(shell, {
      x: Math.min(68, window.innerWidth * 0.055),
      opacity: 0,
      duration: 0.34,
      ease: "power3.inOut",
      onComplete: function () {
        window.location.assign(href);
      }
    });
  }

  function generateReferenceId(slug) {
    var prefix = (slug || "SVC")
      .replace(/[^a-zA-Z]/g, "")
      .slice(0, 3)
      .toUpperCase() || "GEN";
    var num;
    if (window.crypto && window.crypto.getRandomValues) {
      var arr = new Uint32Array(1);
      window.crypto.getRandomValues(arr);
      num = String(1000000 + (arr[0] % 9000000));
    } else {
      num = String(Date.now()).slice(-7);
    }
    return "SVC-" + prefix + "-" + num;
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
  }

  function ensureReceiptPrinterAssets() {
    if (!document.getElementById("svc-inquiry-form")) return;
    if (!document.querySelector('link[href^="/components/receipt-printer.css"]')) {
      var link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "/components/receipt-printer.css?v=20261226";
      document.head.appendChild(link);
    }
    if (!document.querySelector('script[src^="/components/receipt-printer.js"]')) {
      var s = document.createElement("script");
      s.src = "/components/receipt-printer.js?v=20261226";
      s.defer = true;
      document.head.appendChild(s);
    }
  }

  function bindInquiryForm() {
    var form = document.getElementById("svc-inquiry-form");
    if (!form || form.__bound) return;
    form.__bound = true;
    ensureReceiptPrinterAssets();

    var serviceTitle = form.getAttribute("data-service-title") || "";
    var serviceSlug = form.getAttribute("data-service-slug") || "";
    var submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn && !submitBtn.querySelector(".svc-submit-arrow")) {
      var labelTxt = submitBtn.textContent.trim() || "Send message";
      submitBtn.innerHTML =
        '<span>' + labelTxt + '</span>' +
        '<span class="svc-submit-arrow" aria-hidden="true">' +
          '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">' +
            '<path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
        '</span>';
    }
    var statusBox = document.getElementById("svc-inquiry-status");
    var isSubmitting = false;

    function setFieldError(name, msg) {
      var input = form.elements[name];
      var err = form.querySelector('[data-error-for="' + name + '"]');
      if (input && input.setAttribute) {
        if (msg) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
      }
      if (err) err.textContent = msg || "";
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isSubmitting) return;

      var fullName = (form.elements.fullName?.value || "").trim();
      var email = (form.elements.email?.value || "").trim();
      var company = (form.elements.company?.value || "").trim();
      var description = (form.elements.description?.value || "").trim();
      var budget = (form.elements.budget?.value || "Not decided yet").trim();
      var timeline = (form.elements.timeline?.value || "Flexible").trim();
      var requirements = Array.prototype.slice
        .call(form.querySelectorAll('input[name="requirements"]:checked'))
        .map(function (el) { return el.value; });

      var hasError = false;
      setFieldError("fullName", "");
      setFieldError("email", "");
      setFieldError("description", "");

      if (!fullName) {
        setFieldError("fullName", "Please enter your full name.");
        hasError = true;
      }
      if (!email) {
        setFieldError("email", "Please enter your email address.");
        hasError = true;
      } else if (!isValidEmail(email)) {
        setFieldError("email", "Please enter a valid email address.");
        hasError = true;
      }
      if (!description) {
        setFieldError("description", "Please share a short description of what you would like to build.");
        hasError = true;
      }

      if (hasError) {
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid && firstInvalid.focus) firstInvalid.focus();
        return;
      }

      isSubmitting = true;
      var labelSpan = submitBtn ? submitBtn.querySelector("span") : null;
      var originalLabel = labelSpan ? labelSpan.textContent : (submitBtn ? submitBtn.textContent : "Send Message");
      if (submitBtn) {
        submitBtn.disabled = true;
        if (labelSpan) labelSpan.textContent = "Preparing inquiry…";
        else submitBtn.textContent = "Preparing inquiry…";
      }

      var referenceId = generateReferenceId(serviceSlug);
      var submittedAt = new Date().toISOString();

      // Structured payload ready for future backend API & receipt-printer integration
      var payload = {
        referenceId: referenceId,
        submittedAt: submittedAt,
        serviceName: serviceTitle,
        serviceSlug: serviceSlug,
        fullName: fullName,
        email: email,
        company: company || null,
        projectDescription: description,
        selectedRequirements: requirements,
        estimatedBudget: budget,
        expectedTimeline: timeline,
        deliveryStatus: "backend_not_connected"
      };

      window.__lastServiceInquiry = payload;
      document.dispatchEvent(new CustomEvent("service:inquiry", { detail: payload }));

      setTimeout(function () {
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          if (labelSpan) labelSpan.textContent = originalLabel;
          else submitBtn.textContent = originalLabel;
        }

        if (statusBox) {
          var mailSubject = encodeURIComponent("[" + referenceId + "] " + serviceTitle + " — Project Inquiry");
          var mailBody = encodeURIComponent(
            "Reference ID: " + referenceId + "\n" +
            "Service: " + serviceTitle + "\n" +
            "Name: " + fullName + "\n" +
            "Email: " + email + "\n" +
            (company ? "Company / Brand: " + company + "\n" : "") +
            "Requirements: " + (requirements.length ? requirements.join(", ") : "Not specified") + "\n" +
            "Estimated Budget: " + budget + "\n" +
            "Expected Timeline: " + timeline + "\n\n" +
            "Project Description:\n" + description
          );

          statusBox.hidden = false;
          statusBox.innerHTML =
            '<p class="svc-status-eyebrow">Inquiry prepared — backend not yet connected</p>' +
            '<h3>Reference ID: <span class="svc-status-ref">' + escapeHtml(referenceId) + '</span></h3>' +
            '<p>Your inquiry for <strong>' + escapeHtml(serviceTitle) + '</strong> has been validated and structured, ' +
            'but live backend submission is not connected yet — so this message has <strong>not</strong> been sent automatically.</p>' +
            '<div class="svc-status-summary">' +
              '<strong>Service:</strong> ' + escapeHtml(serviceTitle) + '<br/>' +
              '<strong>From:</strong> ' + escapeHtml(fullName) + ' (' + escapeHtml(email) + ')' +
              (company ? ' · ' + escapeHtml(company) : '') + '<br/>' +
              '<strong>Requirements:</strong> ' + escapeHtml(requirements.length ? requirements.join(', ') : 'Not specified') + '<br/>' +
              '<strong>Budget / Timeline:</strong> ' + escapeHtml(budget) + ' · ' + escapeHtml(timeline) +
            '</div>' +
            '<div class="svc-cta-actions">' +
              '<button type="button" class="svc-btn-primary" data-rp-reopen>View Receipt Printer</button>' +
              '<a class="svc-btn-secondary" href="mailto:anjanp93722@gmail.com?subject=' + mailSubject + '&body=' + mailBody + '">Open in Email App</a>' +
            '</div>';

          var reopenBtn = statusBox.querySelector("[data-rp-reopen]");
          if (reopenBtn) {
            reopenBtn.addEventListener("click", function () {
              if (window.ReceiptPrinter) window.ReceiptPrinter.openAndPrint(payload);
            });
          }

          if (statusBox.scrollIntoView) {
            statusBox.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
          }
        }
      }, 220);
    });
  }

  function bindTransitions() {
    document.querySelectorAll("[data-svc-close]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        var href = el.getAttribute("href") || "/#services-arc";
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        runCloseTransition(href);
      });
    });

    // Smooth scroll to #project-inquiry when clicking "Start a conversation"
    document.querySelectorAll('a[href="#project-inquiry"]').forEach(function (el) {
      el.addEventListener("click", function (e) {
        var target = document.getElementById("project-inquiry");
        if (!target) return;
        e.preventDefault();
        if (lenisInstance && !reduced) {
          lenisInstance.scrollTo(target, { offset: -24 });
        } else {
          target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        }
      });
    });

    // Hover preloading cache so images are already decoded on click
    var preloaded = {};
    function preloadImage(src) {
      if (!src || preloaded[src]) return;
      preloaded[src] = true;
      var i = new Image();
      i.decoding = "async";
      i.src = src;
      if (typeof i.decode === "function") i.decode().catch(function () {});
    }

    var isTransitioning = false;

    // Overview cards -> detail pages with GPU-only FLIP shared-element transition
    document.querySelectorAll("[data-svc-open]").forEach(function (card) {
      var cardImg = card.querySelector("img");
      if (cardImg) {
        var srcHint = cardImg.getAttribute("src");
        card.addEventListener("pointerenter", function () { preloadImage(srcHint); }, { passive: true });
        card.addEventListener("focus", function () { preloadImage(srcHint); }, { passive: true });
      }

      card.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        var href = card.getAttribute("href");
        var slug = card.getAttribute("data-slug") || "";
        var index = Number(card.getAttribute("data-index") || 0);
        var media = card.querySelector(".svc-work-media, .svc-overview-media");
        var img = card.querySelector("img");
        if (!href || !media || !img || reduced || !window.gsap) return;
        if (isTransitioning) { e.preventDefault(); return; }

        e.preventDefault();
        isTransitioning = true;

        var imgSrc = img.getAttribute("src");
        var rect = media.getBoundingClientRect();
        var radius = getComputedStyle(media).borderTopLeftRadius || "16px";
        try {
          sessionStorage.setItem(
            TRANSITION_KEY,
            JSON.stringify({
              slug: slug,
              image: imgSrc,
              activeIndex: index,
              scrollY: 0,
              rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
              ts: Date.now()
            })
          );
        } catch (_) {}

        // Exact destination full-bleed hero bounds: .svc-hero-full { top: 0; left: 0; width: 100vw; height: min(92svh, 896px); }
        var vw = window.innerWidth;
        var vh = window.innerHeight;
        var targetW = vw;
        var targetH = Math.min(vh * 0.92, 896);

        var overlay = document.createElement("div");
        overlay.setAttribute("data-svc-transition-overlay", "");
        overlay.style.cssText =
          "position:fixed;inset:0;z-index:55;pointer-events:all;overflow:hidden;background:transparent;";

        var clone = document.createElement("div");
        clone.style.cssText =
          "position:fixed;left:0;top:0;width:" + targetW + "px;height:" + targetH + "px;" +
          "overflow:hidden;transform-origin:0 0;will-change:transform,clip-path;";

        var cImg = document.createElement("img");
        cImg.src = imgSrc;
        cImg.alt = "";
        cImg.style.cssText = "width:100%;height:100%;object-fit:cover;object-position:center;display:block;will-change:transform;";
        clone.appendChild(cImg);
        overlay.appendChild(clone);

        var sx = rect.width / Math.max(1, targetW);
        var sy = rect.height / Math.max(1, targetH);
        window.gsap.set(clone, {
          x: rect.left,
          y: rect.top,
          scaleX: sx,
          scaleY: sy,
          clipPath: "inset(0px round " + radius + ")"
        });

        var catalogShell = document.querySelector(".svc-shell");
        var started = false;
        function runFlip() {
          if (started) return;
          started = true;
          document.body.appendChild(overlay);

          var tl = window.gsap.timeline({
            onComplete: function () {
              isTransitioning = false;
              window.location.assign(href);
            }
          });
          if (catalogShell) {
            tl.to(catalogShell, { scale: 0.96, opacity: 0.08, duration: 0.55, ease: "power3.inOut" }, 0);
          }
          tl.to(clone, {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            clipPath: "inset(0px round 0px)",
            duration: 0.7,
            ease: "power4.inOut"
          }, 0);
        }

        var dec = new Image();
        dec.src = imgSrc;
        var guard = setTimeout(runFlip, 160);
        if (typeof dec.decode === "function") {
          dec.decode()
            .then(function () { clearTimeout(guard); runFlip(); })
            .catch(function () { clearTimeout(guard); runFlip(); });
        } else if (dec.complete) {
          clearTimeout(guard);
          runFlip();
        } else {
          dec.addEventListener("load", function () { clearTimeout(guard); runFlip(); }, { once: true });
          dec.addEventListener("error", function () { clearTimeout(guard); runFlip(); }, { once: true });
        }
      });
    });
  }

  function bindCatalogControls() {
    var list = document.getElementById("svc-catalog-list");
    if (!list) return;

    var filterBtns = Array.prototype.slice.call(document.querySelectorAll("[data-svc-filter]"));
    var viewBtns = Array.prototype.slice.call(document.querySelectorAll("[data-svc-view]"));
    var items = Array.prototype.slice.call(list.querySelectorAll(".svc-catalog-item"));
    var totalEl = document.querySelector("[data-svc-total]");

    function applyFilter(cat) {
      if (window.gsap) window.gsap.killTweensOf(items);
      filterBtns.forEach(function (btn) {
        var active = btn.getAttribute("data-svc-filter") === cat;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      var toShow = [];
      var toHide = [];
      items.forEach(function (li) {
        var cats = (li.getAttribute("data-categories") || "").split("|");
        var match = cat === "All" || cats.indexOf(cat) !== -1;
        if (match) toShow.push(li);
        else toHide.push(li);
      });

      if (totalEl) totalEl.textContent = "(" + String(toShow.length).padStart(2, "0") + ")";

      if (reduced || !window.gsap) {
        toHide.forEach(function (li) { li.hidden = true; li.style.opacity = ""; li.style.transform = ""; });
        toShow.forEach(function (li) { li.hidden = false; li.style.opacity = ""; li.style.transform = ""; });
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        return;
      }

      // Smooth fade-out of non-matching cards, then coordinated reveal of matching cards
      var visibleNow = toHide.filter(function (li) { return !li.hidden; });
      function revealMatching() {
        toHide.forEach(function (li) { li.hidden = true; li.style.opacity = ""; li.style.transform = ""; });
        toShow.forEach(function (li) { li.hidden = false; });
        window.gsap.fromTo(
          toShow,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            stagger: { amount: 0.16, from: "start" },
            ease: "power3.out",
            clearProps: "transform,opacity",
            onComplete: function () {
              if (window.ScrollTrigger) window.ScrollTrigger.refresh();
            }
          }
        );
      }

      if (visibleNow.length) {
        window.gsap.to(visibleNow, {
          opacity: 0,
          y: -10,
          duration: 0.18,
          ease: "power2.in",
          onComplete: revealMatching
        });
      } else {
        revealMatching();
      }
    }

    function applyView(mode) {
      var isList = mode === "list";
      list.classList.toggle("is-list", isList);
      list.classList.toggle("is-grid", !isList);
      viewBtns.forEach(function (btn) {
        var active = btn.getAttribute("data-svc-view") === mode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.getAttribute("data-svc-filter") || "All");
      });
    });

    viewBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyView(btn.getAttribute("data-svc-view") || "grid");
      });
    });

  }

  function bindGlobalMenu() {
    var menuRoot = document.getElementById("site-menu");
    var menuBtn = menuRoot ? menuRoot.querySelector('button[aria-controls="site-menu"]') : document.querySelector("[data-svc-menu-toggle]");
    var menuPanel = document.getElementById("site-menu-panel") || document.getElementById("svc-site-menu-panel");
    if (!menuBtn || !menuPanel || menuBtn.__bound) return;
    menuBtn.__bound = true;

    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", open ? "false" : "true");
      menuPanel.hidden = open;
    });
    document.addEventListener("click", function (e) {
      if (!menuPanel.hidden && !menuPanel.contains(e.target) && !menuBtn.contains(e.target)) {
        menuBtn.setAttribute("aria-expanded", "false");
        menuPanel.hidden = true;
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menuPanel.hidden) {
        menuBtn.setAttribute("aria-expanded", "false");
        menuPanel.hidden = true;
      }
    });
  }

  function initGlobalCursor() {
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;
    if (document.body.__globalCursorReady) return;
    // Enforce strictly ONE .cursor-root instance per document
    var roots = document.querySelectorAll(".cursor-root");
    if (!roots.length) return;
    for (var r = 1; r < roots.length; r++) roots[r].remove();
    var root = roots[0];
    var disc = root.querySelector(".cursor-disc");
    if (!disc) return;
    var labelEl = disc.querySelector("span");
    document.body.__globalCursorReady = true;
    document.documentElement.classList.add("has-cursor");

    if (typeof root.showPopover === "function") {
      try { root.showPopover(); } catch (_) {}
    }

    var x = window.innerWidth / 2;
    var y = window.innerHeight / 2;
    var tx = x;
    var ty = y;
    var visible = false;
    var raf = 0;

    function tick() {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      root.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    }

    function wakeCursor() {
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function setState(state, text) {
      disc.setAttribute("data-state", state);
      if (labelEl) labelEl.textContent = text || "";
    }

    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        x = tx;
        y = ty;
        root.style.opacity = "1";
      }
      var target = e.target && e.target.closest ? e.target.closest("[data-cursor], [data-svc-open], a, button, input, textarea, select") : null;
      if (target) {
        var customLabel = target.getAttribute("data-cursor");
        if (customLabel) {
          setState("label", customLabel);
        } else if (target.matches("[data-svc-open]")) {
          setState("label", "VIEW SERVICE");
        } else if (target.matches("input, textarea, select")) {
          setState("dot", "");
        } else {
          setState("dot", "");
        }
      } else {
        setState("dot", "");
      }
      wakeCursor();
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
      visible = false;
      root.style.opacity = "0";
    }, { passive: true });
  }

  function bindHeaderTone() {
    var header = document.querySelector("header[data-site-nav]");
    var hero = document.querySelector(".svc-hero-full");
    if (!header || !hero) return;
    var brand = header.querySelector("a[aria-label*='home']");
    var cta = header.querySelector("a[href='/contact'], button.group");
    function update() {
      var onPaper = window.scrollY > Math.max(120, hero.offsetHeight - 64);
      header.classList.toggle("is-on-paper", onPaper);
      if (brand) {
        brand.classList.toggle("text-white", !onPaper);
        brand.classList.toggle("text-ink", onPaper);
      }
      if (cta) {
        cta.classList.toggle("bg-white", !onPaper);
        cta.classList.toggle("text-ink", !onPaper);
        cta.classList.toggle("bg-ink", onPaper);
        cta.classList.toggle("text-white", onPaper);
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
  }

  function boot() {
    initScopedLenis();
    playEnterAnimation();
    setupScrollReveals();
    bindTransitions();
    bindInquiryForm();
    bindCatalogControls();
    bindGlobalMenu();
    bindHeaderTone();
    initGlobalCursor();
  }

  window.addEventListener("pagehide", function () {
    document.querySelectorAll("[data-svc-transition-overlay]").forEach(function (n) { n.remove(); });
    teardownLenis();
  });
  window.addEventListener("pageshow", function (e) {
    document.querySelectorAll("[data-svc-transition-overlay]").forEach(function (n) { n.remove(); });
    var shell = document.querySelector(".svc-shell");
    if (shell && window.gsap) window.gsap.set(shell, { clearProps: "transform,opacity" });
    if (e.persisted) initScopedLenis();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

(function () {
  'use strict';

  var SERVICES_FALLBACK = [
    { slug: '3d-web-development', title: '3D Web Development' },
    { slug: 'immersive-digital-experiences', title: 'Immersive Digital Experiences' },
    { slug: 'creative-frontend-engineering', title: 'Creative Frontend Engineering' },
    { slug: 'ai-agent-systems', title: 'AI Agent Systems' },
    { slug: 'intelligent-workflow-automation', title: 'Intelligent Workflow Automation' },
    { slug: 'interactive-product-experiences', title: 'Interactive Product Experiences' },
    { slug: 'webgl-spatial-experiences', title: 'WebGL Spatial Experiences' },
    { slug: 'digital-experience-engineering', title: 'Digital Experience Engineering' }
  ];

  function ensureStylesheet(href) {
    if (document.querySelector('link[rel="stylesheet"][href="' + href + '"]')) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }

  function ensureScript(src, isModule) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (!isModule && window.gsap) { resolve(); return; }
        if (isModule && typeof window.mountArcGallery === 'function') { resolve(); return; }
        existing.addEventListener('load', function () { resolve(); }, { once: true });
        existing.addEventListener('error', function (e) { reject(e); }, { once: true });
        setTimeout(function () { resolve(); }, 80);
        return;
      }
      var s = document.createElement('script');
      if (isModule) s.type = 'module';
      s.src = src;
      s.addEventListener('load', function () { resolve(); }, { once: true });
      s.addEventListener('error', function (e) { reject(e); }, { once: true });
      document.head.appendChild(s);
    });
  }

  function buildSection() {
    var section = document.createElement('section');
    section.id = 'services-arc';
    section.setAttribute('data-tone', 'paper');
    section.setAttribute('aria-label', 'Services');
    section.className = 'tone-paper services-arc-section';

    var stage = document.createElement('div');
    stage.className = 'services-arc-stage';

    var wrap = document.createElement('div');
    wrap.className = 'wrap';

    var header = document.createElement('div');
    header.className = 'services-arc-header';

    var heading = document.createElement('h2');
    heading.className = 'services-arc-heading';
    heading.textContent = 'Services';
    header.appendChild(heading);

    var allLink = document.createElement('a');
    allLink.className = 'services-arc-all-link';
    allLink.href = '/services';
    allLink.innerHTML =
      '<span>View All Services</span>' +
      '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
      '<path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    header.appendChild(allLink);

    wrap.appendChild(header);

    var controlsRow = document.createElement('div');
    controlsRow.className = 'services-arc-controls-row';
    controlsRow.innerHTML =
      '<div class="services-arc-rail" aria-hidden="true"><div class="services-arc-rail-fill" data-arc-progress></div></div>' +
      '<button type="button" class="services-arc-btn" data-arc-prev aria-label="Previous service">' +
      '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5L5.5 8L10 12.5"/></svg></button>' +
      '<button type="button" class="services-arc-btn" data-arc-next aria-label="Next service">' +
      '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5"/></svg></button>';
    wrap.appendChild(controlsRow);

    stage.appendChild(wrap);

    var pane = document.createElement('div');
    pane.id = 'services-arc-canvas';
    pane.className = 'arc-gallery-pane';

    var fallback = document.createElement('ul');
    fallback.className = 'arc-fallback-list';
    fallback.setAttribute('aria-label', 'Services');
    fallback.innerHTML = SERVICES_FALLBACK.map(function (s) {
      return '<li><a href="/services/' + s.slug + '">' + s.title + '</a></li>';
    }).join('');
    pane.appendChild(fallback);

    var canvas = document.createElement('canvas');
    canvas.className = 'arc-gallery-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    pane.appendChild(canvas);

    stage.appendChild(pane);
    section.appendChild(stage);
    return section;
  }

  function mountPane(pane) {
    ensureStylesheet('/components/arc-gallery.css');
    ensureScript('/components/arc-gallery.js', true)
      .then(function () {
        if (typeof window.mountArcGallery === 'function') {
          window.mountArcGallery(pane);
        }
      })
      .catch(function (err) {
        console.error('[services-injector] Failed to initialize ArcGallery:', err);
      });
  }

  function ensurePlaced() {
    var work = document.getElementById('work');
    if (!work || !work.parentNode) return false;

    var existing = document.getElementById('services-arc');
    if (existing) {
      if (existing.nextElementSibling !== work) {
        work.parentNode.insertBefore(existing, work);
      }
      var pane = existing.querySelector('#services-arc-canvas');
      if (pane) mountPane(pane);
      return true;
    }

    var section = buildSection();
    work.parentNode.insertBefore(section, work);
    mountPane(section.querySelector('#services-arc-canvas'));
    return true;
  }

  var observer = null;
  function watchHydration() {
    if (observer || !window.MutationObserver) return;
    observer = new MutationObserver(function () {
      var work = document.getElementById('work');
      if (!work) return;
      var sec = document.getElementById('services-arc');
      if (!sec || sec.nextElementSibling !== work) {
        ensurePlaced();
      }
    });
    observer.observe(document.body || document.documentElement, {
      childList: true,
      subtree: true
    });
  }

  function boot() {
    ensureStylesheet('/components/arc-gallery.css');
    ensurePlaced();
    watchHydration();

    var tries = 0;
    var timer = setInterval(function () {
      ensurePlaced();
      tries++;
      if (tries >= 20) clearInterval(timer);
    }, 250);
  }

  var booted = false;
  var gateObserver = null;
  var warnTimer = null;

  function isAppCommitted() {
    var st = document.getElementById('statement');
    return !!(st && st.hasAttribute('data-portal'));
  }

  function startOnce() {
    if (booted) return;
    booted = true;
    if (gateObserver) {
      gateObserver.disconnect();
      gateObserver = null;
    }
    if (warnTimer) {
      clearTimeout(warnTimer);
      warnTimer = null;
    }
    boot();
    if (window.location.hash === '#services-arc') {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          var target = document.getElementById('services-arc');
          if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      });
    }
  }

  function scheduleBoot() {
    if (isAppCommitted()) {
      window.setTimeout(startOnce, 0);
      return;
    }
    if (window.MutationObserver) {
      var st = document.getElementById('statement');
      gateObserver = new MutationObserver(function () {
        if (isAppCommitted()) {
          window.setTimeout(startOnce, 0);
        }
      });
      gateObserver.observe(st || document.documentElement, {
        attributes: true,
        attributeFilter: ['data-portal'],
        subtree: !st
      });
    }
    warnTimer = window.setTimeout(function () {
      if (!booted) {
        console.warn('[services-injector] Hydration signal (#statement[data-portal]) not detected; leaving Services unmounted to preserve React hydration integrity.');
      }
    }, 15000);
  }

  if (document.readyState === 'complete') {
    scheduleBoot();
  } else {
    window.addEventListener('load', scheduleBoot, { once: true });
  }
})();

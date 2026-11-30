(() => {
  const reducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const states = new WeakMap();
  const transitionTimeout = 1200;

  function finishTransition(preloader, state) {
    if (state.cleanupTimer || state.completed) return;
    state.cleanupTimer = window.setTimeout(() => {
      state.completed = true;
      state.cleanupTimer = undefined;
      preloader.setAttribute("aria-hidden", "true");
    }, transitionTimeout);
  }

  function open(preloader, state, delay) {
    window.clearTimeout(state.fallbackTimer);
    window.clearTimeout(state.openingTimer);
    preloader.removeAttribute("aria-hidden");

    if (!preloader.hasAttribute("data-found")) {
      preloader.setAttribute("data-found", "");
    }

    state.openingTimer = window.setTimeout(() => {
      if (!preloader.isConnected) return;
      state.open = true;
      state.completed = false;
      preloader.setAttribute("data-open", "");
      finishTransition(preloader, state);
    }, delay);
  }

  function onTransitionEnd(event) {
    if (
      event.target.matches(".pre-half-top") &&
      event.propertyName === "transform"
    ) {
      const state = states.get(event.currentTarget);
      if (!state) return;
      window.clearTimeout(state.cleanupTimer);
      state.cleanupTimer = undefined;
      state.completed = true;
      event.currentTarget.setAttribute("aria-hidden", "true");
    }
  }

  function register(preloader, isInitial) {
    if (states.has(preloader)) return;

    const state = {
      completed: false,
      open: preloader.hasAttribute("data-open"),
      reopenAttempts: 0,
    };
    states.set(preloader, state);
    preloader.addEventListener("transitionend", onTransitionEnd);

    if (reducedMotion) {
      preloader.setAttribute("data-found", "");
      state.open = true;
      preloader.setAttribute("data-open", "");
      state.completed = true;
      preloader.setAttribute("aria-hidden", "true");
    } else if (state.open) {
      finishTransition(preloader, state);
    } else {
      state.fallbackTimer = window.setTimeout(
        () => open(preloader, state, 700),
        isInitial ? 5000 : 250
      );
    }
  }

  function addedPreloaders(node) {
    if (!(node instanceof Element)) return;
    if (node.matches(".pre")) register(node, false);
    node.querySelectorAll(".pre").forEach((preloader) =>
      register(preloader, false)
    );
  }

  const initialPreloader = document.querySelector(".pre");
  if (initialPreloader) register(initialPreloader, true);

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "childList") {
        record.addedNodes.forEach(addedPreloaders);
        continue;
      }

      const preloader = record.target;
      const state = states.get(preloader);
      if (!state) continue;

      if (preloader.hasAttribute("data-open")) {
        state.open = true;
        window.clearTimeout(state.fallbackTimer);
        finishTransition(preloader, state);
      } else if (state.open && state.reopenAttempts < 1) {
        state.open = false;
        state.completed = false;
        state.reopenAttempts += 1;
        open(preloader, state, 0);
      }
    }
  });

  observer.observe(document, {
    attributes: true,
    attributeFilter: ["data-open"],
    childList: true,
    subtree: true,
  });
})();

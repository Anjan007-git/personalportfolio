const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const consoleLogs = [];
  page.on('console', msg => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => consoleLogs.push(`[PAGEERR] ${err.toString()}`));

  await page.evaluateOnNewDocument(() => {
    // Override webpackChunk_N_E
    let chunkList = [];
    Object.defineProperty(window, 'webpackChunk_N_E', {
      get() { return chunkList; },
      set(val) {
        chunkList = val;
        const origPush = chunkList.push.bind(chunkList);
        chunkList.push = function(...args) {
          const chunkData = args[0];
          const modules = chunkData?.[1];
          if (modules && modules['12115']) {
            const origReact = modules['12115'];
            modules['12115'] = function(e, t, r) {
              origReact(e, t, r);
              const origUseEffect = t.useEffect;
              t.useEffect = function(fn, deps) {
                // Wrap effect to see which components register effects
                return origUseEffect.call(this, function() {
                  const fnStr = fn.toString();
                  if (fnStr.includes('prefers-reduced-motion') || fnStr.includes('skills')) {
                    console.log('[PRELOADER USE_EFFECT EXECUTING!]');
                  }
                  return fn.apply(this, arguments);
                }, deps);
              };
            };
          }
          return origPush(...args);
        };
      }
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  consoleLogs.forEach(l => console.log(l));
  await browser.close();
})();

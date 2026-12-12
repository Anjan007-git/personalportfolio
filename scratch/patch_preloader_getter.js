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
    let chunkList = [];
    Object.defineProperty(window, 'webpackChunk_N_E', {
      get() { return chunkList; },
      set(val) {
        chunkList = val;
        const origPush = chunkList.push.bind(chunkList);
        chunkList.push = function(...args) {
          const chunkData = args[0];
          const modules = chunkData?.[1];
          if (modules && modules['24351']) {
            const origFn = modules['24351'];
            modules['24351'] = function(e, t, r) {
              origFn(e, t, r);
              // In webpack, r.d defines getters on t using Object.defineProperty
              // Let's replace the getter on t for Preloader
              const origDesc = Object.getOwnPropertyDescriptor(t, 'Preloader');
              const origGet = origDesc.get;
              Object.defineProperty(t, 'Preloader', {
                configurable: true,
                enumerable: true,
                get: function() {
                  const comp = origGet();
                  return function PatchedPreloader(props) {
                    console.log('[PATCED PRELOADER COMPONENT FUNCTION CALLED! Props:', JSON.stringify(props).slice(0, 80));
                    return comp(props);
                  };
                }
              });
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

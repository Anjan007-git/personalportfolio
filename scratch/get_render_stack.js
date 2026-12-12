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
    let callCount = 0;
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
              const origD = r.d;
              r.d = function(target, exportsMap) {
                if (exportsMap && exportsMap.Preloader) {
                  const origGetter = exportsMap.Preloader;
                  exportsMap.Preloader = function() {
                    const originalComponent = origGetter();
                    const wrapped = function(props) {
                      callCount++;
                      if (callCount <= 3) {
                        console.log(`[CALL ${callCount} STACK]:\n`, new Error().stack);
                      }
                      return originalComponent.apply(this, arguments);
                    };
                    Object.assign(wrapped, originalComponent);
                    return wrapped;
                  };
                }
                return origD.call(this, target, exportsMap);
              };
              origFn(e, t, r);
            };
          }
          return origPush(...args);
        };
      }
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 500));

  consoleLogs.forEach(l => console.log(l));
  await browser.close();
})();

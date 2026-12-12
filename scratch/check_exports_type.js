const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const logs = [];
  page.on('console', msg => logs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => logs.push(`[PAGEERR] ${err.toString()}`));

  await page.evaluateOnNewDocument(() => {
    // Intercept webpack chunk loading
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
            modules['24351'] = function(module, exports, require) {
              origFn(module, exports, require);
              const origPreloader = exports.Preloader;
              // Check what kind of function/object Preloader is
              console.log('[EXPORTS 24351 keys]:', Object.keys(exports));
              console.log('[TYPE OF Preloader]:', typeof origPreloader);
              exports.Preloader = function(props) {
                console.log('[PRELOADER CALLED!]');
                return origPreloader.apply(this, arguments);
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

  console.log('--- Logs ---');
  logs.forEach(l => console.log(l));

  await browser.close();
})();

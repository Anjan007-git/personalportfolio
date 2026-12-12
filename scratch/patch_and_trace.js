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
    // Override webpackChunk_N_E push
    let chunkList = [];
    Object.defineProperty(window, 'webpackChunk_N_E', {
      get() { return chunkList; },
      set(val) {
        chunkList = val;
        const origPush = chunkList.push.bind(chunkList);
        chunkList.push = function(...args) {
          const chunkData = args[0];
          const chunkIds = chunkData?.[0];
          const modules = chunkData?.[1];
          if (modules && modules['24351']) {
            console.log('[PATCHING MODULE 24351 in chunk', chunkIds, ']');
            const origFn = modules['24351'];
            modules['24351'] = function(module, exports, require) {
              origFn(module, exports, require);
              const origPreloader = exports.Preloader;
              exports.Preloader = function(props) {
                console.log('[REACT RUNNING Preloader! Skills count:', props?.skills?.length, ']');
                return origPreloader(props);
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

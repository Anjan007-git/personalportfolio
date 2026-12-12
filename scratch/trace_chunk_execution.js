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
          const chunkIds = chunkData?.[0];
          const modules = chunkData?.[1];
          if (modules && modules['24351']) {
            console.log('[FOUND 24351 IN CHUNK]', chunkIds);
            const origFn = modules['24351'];
            modules['24351'] = function(e, t, r) {
              console.log('[EXECUTING FACTORY 24351]');
              origFn(e, t, r);
              // r.d was used to define Preloader: () => l
              // Let's inspect exports
              console.log('[EXPORTS 24351 keys]:', Object.keys(t));
              console.log('[t.Preloader]:', t.Preloader);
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

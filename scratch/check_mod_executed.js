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
          if (modules) {
            for (const modId in modules) {
              const origFn = modules[modId];
              modules[modId] = function(e, t, r) {
                console.log(`[EXEC MODULE ${modId}]`);
                return origFn.apply(this, arguments);
              };
            }
          }
          return origPush(...args);
        };
      }
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));

  const hasPreloaderMod = consoleLogs.some(l => l.includes('[EXEC MODULE 24351]'));
  const hasNavMod = consoleLogs.some(l => l.includes('[EXEC MODULE 26330]'));
  console.log('Module 24351 (Preloader) executed?', hasPreloaderMod);
  console.log('Module 26330 (Nav) executed?', hasNavMod);

  await browser.close();
})();

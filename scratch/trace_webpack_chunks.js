const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const consoleLogs = [];
  page.on('console', msg => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => consoleLogs.push(`[ERR] ${err.toString()}`));

  // Hook into layout chunk when requested or monkey patch before it runs
  await page.evaluateOnNewDocument(() => {
    // Intercept webpackChunk_N_E
    let chunkArray = [];
    Object.defineProperty(window, 'webpackChunk_N_E', {
      get() { return chunkArray; },
      set(val) {
        chunkArray = val;
        const origPush = chunkArray.push.bind(chunkArray);
        chunkArray.push = function(...args) {
          console.log('[WEBPACK] chunk pushed:', args[0]?.[0]);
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

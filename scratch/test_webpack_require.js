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

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  const testExec = await page.evaluate(() => {
    // Let's test calling module 24351 manually
    // Webpack's __webpack_require__ is usually accessible via webpackChunk_N_E or similar
    // Let's inspect webpackChunk_N_E
    let req;
    window.webpackChunk_N_E.push([
      ['test-chunk'],
      {},
      function(r) { req = r; }
    ]);
    if (!req) return { err: 'could not get require' };
    
    const preloaderModule = req(24351);
    return {
      keys: Object.keys(preloaderModule),
      preloaderFn: typeof preloaderModule.Preloader
    };
  });

  console.log('Test Exec:', JSON.stringify(testExec, null, 2));
  consoleLogs.forEach(l => console.log(l));

  await browser.close();
})();

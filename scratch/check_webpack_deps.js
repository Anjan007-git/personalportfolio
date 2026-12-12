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
  await new Promise(r => setTimeout(r, 2000));

  const checkO = await page.evaluate(() => {
    let req;
    window.webpackChunk_N_E.push([
      ['debug-chunk-o'],
      {},
      function(r) { req = r; }
    ]);
    if (!req) return 'no req';

    // In webpack runtime, chunk loading uses installedChunks
    // Let's check req.O or pending deferred entries in webpack
    const deps = [4909, 2619, 3305, 7267, 2014, 8441, 1255, 7358];
    const results = {};
    for (const d of deps) {
      results[d] = req.O ? req.O[d] : 'no req.O';
    }
    return {
      results,
      hasO: typeof req.O,
      fnO: req.O?.toString()
    };
  });

  console.log('Webpack O check:', JSON.stringify(checkO, null, 2));
  await browser.close();
})();

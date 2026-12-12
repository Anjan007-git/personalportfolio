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
    let req;
    window.webpackChunk_N_E.push([
      ['test-chunk-call'],
      {},
      function(r) { req = r; }
    ]);
    if (!req) return { err: 'could not get require' };
    
    const preloaderModule = req(24351);
    try {
      // Call Preloader as a plain function with skills prop
      const vdom = preloaderModule.Preloader({ skills: ['UI/UX', 'Python'] });
      return {
        vdomType: typeof vdom,
        vdomKeys: Object.keys(vdom || {}),
        vdomProps: Object.keys(vdom?.props || {})
      };
    } catch (e) {
      return { err: e.toString() };
    }
  });

  console.log('Call result:', JSON.stringify(testExec, null, 2));
  consoleLogs.forEach(l => console.log(l));

  await browser.close();
})();

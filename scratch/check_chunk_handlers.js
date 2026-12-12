const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 2000));

  const checkKeys = await page.evaluate(() => {
    let req;
    window.webpackChunk_N_E.push([
      ['debug-keys'],
      {},
      function(r) { req = r; }
    ]);
    const oHandlers = Object.keys(req.O);
    const testChunks = [4909, 2619, 3305, 7267, 2014, 8441, 1255, 7358];
    const status = {};
    for (const id of testChunks) {
      status[id] = oHandlers.map(h => ({ handler: h, result: req.O[h](id) }));
    }
    return {
      handlers: oHandlers,
      status
    };
  });

  console.log('Installed chunk status per handler:');
  console.dir(checkKeys, { depth: 5 });
  await browser.close();
})();

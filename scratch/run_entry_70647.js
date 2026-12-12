const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 2000));

  const executed = await page.evaluate(() => {
    let req;
    window.webpackChunk_N_E.push([
      ['debug-run-entry'],
      {},
      function(r) { req = r; }
    ]);
    try {
      const res = req(70647);
      return { success: true, resType: typeof res };
    } catch (e) {
      return { success: false, err: e.toString() };
    }
  });

  console.log('Direct execution of module 70647:', JSON.stringify(executed, null, 2));
  await browser.close();
})();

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

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  const check = await page.evaluate(() => {
    // Check installed chunk status in webpack
    const deps = [4909, 2619, 3305, 7267, 2014, 8441, 1255, 7358];
    // Can we see webpack internal installed chunks?
    // Let's inspect __webpack_require__ or window.__next_f
    return {
      windowKeys: Object.keys(window).filter(k => k.includes('webpack') || k.includes('next')),
      webpackChunk_N_E_length: window.webpackChunk_N_E?.length
    };
  });

  console.log('Check:', JSON.stringify(check, null, 2));
  await browser.close();
})();

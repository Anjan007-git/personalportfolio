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
    // Intercept Flight stream parser
    // Check what modules React Flight tries to load via __webpack_require__
    let origWebpackRequire;
    Object.defineProperty(window, '__webpack_require__', {
      get() { return origWebpackRequire; },
      set(fn) {
        origWebpackRequire = fn;
        console.log('[WEBPACK REQUIRE INSTALLED]');
      }
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  const flightDetails = await page.evaluate(() => {
    // Let's inspect react flight stream chunks in __next_f
    return {
      next_f_items: window.__next_f.map(item => {
        if (Array.isArray(item)) {
          return item[0] === 1 ? item[1].slice(0, 40) : item[0];
        }
        return typeof item;
      })
    };
  });

  console.log('Flight Details:', JSON.stringify(flightDetails, null, 2));
  await browser.close();
})();

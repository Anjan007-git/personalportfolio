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
    // Intercept window.__next_f.push
    let array = [];
    Object.defineProperty(window, '__next_f', {
      get() { return array; },
      set(val) {
        array = val;
        const origPush = array.push.bind(array);
        array.push = function(...args) {
          const item = args[0];
          if (Array.isArray(item) && typeof item[1] === 'string') {
            if (item[1].includes('24351') || item[1].includes('Preloader')) {
              console.log('[NEXT_F PRELOADER CHUNK]:', item[1].slice(0, 150));
            }
          }
          return origPush(...args);
        };
      }
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  console.log('--- Logs ---');
  logs.forEach(l => console.log(l));

  await browser.close();
})();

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
    // Intercept console.error to catch silent React/Next errors
    const origError = console.error;
    console.error = function(...args) {
      console.log('[CAUGHT console.error]:', ...args);
      origError(...args);
    };

    window.addEventListener('error', e => {
      console.log('[WINDOW ERROR EVENT]:', e.message, e.filename, e.lineno);
    });

    window.addEventListener('unhandledrejection', e => {
      console.log('[UNHANDLED REJECTION]:', e.reason);
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  console.log('--- Captured Logs ---');
  logs.forEach(l => console.log(l));

  await browser.close();
})();

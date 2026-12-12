const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await page.evaluateOnNewDocument(() => {
    window.addEventListener('error', e => {
      console.log('WINDOW ERROR:', e.message, e.error ? e.error.stack : 'no stack');
    });
    window.addEventListener('unhandledrejection', e => {
      console.log('UNHANDLED REJECTION:', e.reason ? (e.reason.stack || e.reason) : 'no reason');
    });
  });

  page.on('console', msg => {
    console.log(`[PAGE CONSOLE ${msg.type()}]:`, msg.text());
  });

  page.on('pageerror', err => {
    console.log('[PAGE ERROR]:', err.stack || err.message);
  });

  await page.goto('http://localhost:3000/about', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));
  await browser.close();
})();

const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  page.on('console', msg => {
    console.log(`[CONSOLE ${msg.type()}]:`, msg.text());
  });

  page.on('pageerror', err => {
    console.log('[PAGE ERROR]:', err.message);
  });

  await page.goto('http://localhost:3000/work', { waitUntil: 'networkidle2' });
  await browser.close();
})();

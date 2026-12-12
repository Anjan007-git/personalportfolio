const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log(`[BROWSER ${msg.type()}]`, msg.text()));
  page.on('pageerror', err => console.log('[PAGE ERROR]', err.stack || err.message));
  page.on('request', req => console.log('[REQ]', req.method(), req.url()));
  page.on('response', res => console.log('[RES]', res.status(), res.url()));
  page.on('requestfailed', req => console.log('[FAILED REQ]', req.url(), req.failure()?.errorText));

  console.log('Navigating to http://localhost:3000/ ...');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });

  const html = await page.evaluate(() => document.body.innerText);
  console.log('Body preview:', html.slice(0, 300));

  await browser.close();
})();

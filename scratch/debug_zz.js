module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();

  const logs = [];
  page.on('console', msg => {
    logs.push(`[CONSOLE ${msg.type()}] ${msg.text()}`);
  });
  page.on('pageerror', err => {
    logs.push(`[PAGEERROR] ${err.stack || err.toString()}`);
  });
  page.on('response', res => {
    if (res.status() >= 400) {
      logs.push(`[HTTP ${res.status()}] ${res.url()}`);
    }
  });
  page.on('requestfailed', req => {
    logs.push(`[REQ FAILED] ${req.url()} -> ${req.failure()?.errorText}`);
  });

  const url = 'https://personalportfoliozz.vercel.app/';
  console.log('Navigating to', url);
  const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
  console.log('Main HTTP status:', res.status());
  await new Promise(r => setTimeout(r, 3000));

  const bodyText = await page.evaluate(() => document.body.innerText);
  console.log('Body text (first 500 chars):\n', bodyText.slice(0, 500));

  console.log('\n--- LOGS ---');
  logs.forEach(l => console.log(l));

  await browser.close();
})();

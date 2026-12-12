module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  page.on('console', msg => {
    console.log('MSG:', msg.type(), msg.text());
  });

  await page.goto('http://localhost:3000/work/mediscan', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));

  await browser.close();
})();

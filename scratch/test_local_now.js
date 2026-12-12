module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();

  const errs = [];
  page.on('console', m => { if (m.type() === 'error') errs.push('[CONSOLE] ' + m.text()); });
  page.on('pageerror', e => errs.push('[PAGEERROR] ' + (e.stack || e.message)));

  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 2000));

  const text = await page.evaluate(() => document.body.innerText);
  const html = await page.content();
  console.log('Local / hasNextError:', html.includes('__next_error__') || text.includes('Application error'));
  console.log('Local / errs:', errs.length);
  errs.forEach(e => console.log(' ', e));

  await browser.close();
})();

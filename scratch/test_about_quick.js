module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));

  console.log('Loading http://localhost:3000/about ...');
  await page.goto('http://localhost:3000/about', { waitUntil: 'domcontentloaded' });

  // wait 1 second for any scripts
  await new Promise(r => setTimeout(r, 1000));

  const text = await page.evaluate(() => document.body.innerText);
  console.log('Text length:', text.length);
  console.log('First 300 chars:\n', text.slice(0, 300));
  console.log('Has Anjan Prajapati?', text.includes('Anjan Prajapati'));
  console.log('Has 7.70 CGPA?', text.includes('7.70'));
  console.log('Has (AP® — 04)?', text.includes('(AP® — 04)') || text.includes('AP®'));
  console.log('Has Something broke?', text.includes('Something broke'));

  await browser.close();
})();

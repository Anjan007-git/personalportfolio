module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  console.log('Loading http://localhost:3000/about ...');
  await page.goto('http://localhost:3000/about', { waitUntil: 'networkidle2' });

  const text = await page.evaluate(() => document.body.innerText);
  console.log('Text length:', text.length);
  console.log('First 400 chars:\n', text.slice(0, 400));

  const hasAnjan = text.includes('Anjan Prajapati');
  console.log('Has Anjan Prajapati?', hasAnjan);

  await browser.close();
})();

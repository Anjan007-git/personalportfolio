module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));

  console.log('Scrolling deck into view...');
  await page.evaluate(() => {
    const card = document.querySelector('a[href="/work/mediscan"]');
    if (card) {
      card.scrollIntoView({ behavior: 'instant', block: 'center' });
    }
  });
  await new Promise(r => setTimeout(r, 500));

  console.log('Clicking MediScan...');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 5000 }).catch(e => console.log('Wait nav caught:', e.message)),
    page.evaluate(() => {
      const card = document.querySelector('a[href="/work/mediscan"]');
      if (card) card.click();
    })
  ]);

  console.log('Current URL:', page.url());
  console.log('Page title:', await page.title());

  await browser.close();
})();

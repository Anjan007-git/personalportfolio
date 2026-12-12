module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR STACK:', err.stack || err.toString()));

  console.log('Loading http://localhost:3000/ ...');
  await page.goto('http://localhost:3000/', { waitUntil: 'load' });

  // Get the HTML content of the page in the browser
  const title = await page.title();
  console.log('Page Title:', title);

  const errorEl = await page.$('.next-error-h1, #__next-build-watcher');
  if (errorEl) {
    const text = await page.evaluate(el => el.innerText, errorEl);
    console.log('Error El:', text);
  }

  await browser.close();
})();

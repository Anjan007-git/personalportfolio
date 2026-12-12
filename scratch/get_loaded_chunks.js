const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  const chunksLoaded = await page.evaluate(() => {
    return window.webpackChunk_N_E.map(item => item[0]);
  });

  console.log('Loaded Chunk IDs:', JSON.stringify(chunksLoaded));
  await browser.close();
})();

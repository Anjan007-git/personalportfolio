const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const consoleMsgs = [];
  const pageErrors = [];

  page.on('console', msg => consoleMsgs.push({ type: msg.type(), text: msg.text() }));
  page.on('pageerror', err => pageErrors.push(err.toString()));

  console.log('Visiting http://localhost:3000 and waiting 8 seconds...');
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 8000));

  console.log('--- Page Errors ---');
  console.log(pageErrors);

  console.log('--- Console Messages ---');
  consoleMsgs.forEach(m => console.log(`[${m.type}] ${m.text}`));

  const globals = await page.evaluate(() => {
    return {
      webpackChunk_N_E: typeof window.webpackChunk_N_E,
      self_next_f: typeof window.__next_f,
      preloaderExists: !!document.querySelector('.pre')
    };
  });
  console.log('--- Window Globals ---', globals);

  await browser.close();
})();

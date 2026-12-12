module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();

  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

  const errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push('PAGEERROR: ' + (err.stack || err.toString())));

  for (const r of ['/', '/about', '/work', '/contact']) {
    await page.goto(`https://personalportfoliozz.vercel.app${r}`, { waitUntil: 'networkidle2', timeout: 20000 }).catch(() => {});
    await new Promise(res => setTimeout(res, 1000));
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await new Promise(res => setTimeout(res, 500));
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await new Promise(res => setTimeout(res, 500));
    const text = await page.evaluate(() => document.body.innerText);
    console.log(`Mobile ${r}: hasAppError=${text.includes('Application error') || text.includes('Something broke')}`);
  }

  console.log('Mobile errors:', errors.length);
  errors.forEach(e => console.log(' ', e));
  await browser.close();
})();

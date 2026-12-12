module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

const BASE_URL = 'https://personalportfoliozz.vercel.app';
const routes = ['/', '/about', '/work', '/contact', '/work/mediscan', '/work/outreach-os', '/work/quelvyn-ai', '/work/cloudfile-manager'];

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();

  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push({ route: page.url(), type: 'console.error', text: msg.text() });
    }
  });
  page.on('pageerror', err => {
    errors.push({ route: page.url(), type: 'pageerror', text: err.stack || err.toString() });
  });

  // 1. Check if latest commit is deployed on personalportfoliozz.vercel.app
  const resp = await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  const html = await page.content();
  console.log('Has latest commit (AI-Powered Health Application):', html.includes('AI-Powered Health Application'));

  // 2. Check all routes directly
  for (const r of routes) {
    await page.goto(`${BASE_URL}${r}`, { waitUntil: 'domcontentloaded', timeout: 20000 });
    await new Promise(res => setTimeout(res, 1500));
    const text = await page.evaluate(() => document.body.innerText);
    const hasAppError = text.includes('Application error') || text.includes('Something broke');
    console.log(`Direct ${r}: hasAppError=${hasAppError}, textLen=${text.length}`);
  }

  // 3. Test client-side navigation from / -> /work -> /about -> /contact -> /
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  await new Promise(res => setTimeout(res, 1000));
  
  // Scroll down on home
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise(res => setTimeout(res, 1000));

  // Click Menu and navigate
  const menuBtn = await page.$('button[aria-label*="Menu"], button:has-text("Menu")').catch(() => null);
  if (menuBtn) {
    await menuBtn.click();
    await new Promise(res => setTimeout(res, 800));
  }

  // Try clicking links
  for (const href of ['/work', '/about', '/contact', '/']) {
    const clicked = await page.evaluate((h) => {
      const a = document.querySelector(`a[href="${h}"]`);
      if (a) { a.click(); return true; }
      return false;
    }, href);
    await new Promise(res => setTimeout(res, 1500));
    const text = await page.evaluate(() => document.body.innerText);
    console.log(`Client nav to ${href} (clicked=${clicked}): url=${page.url()}, hasAppError=${text.includes('Application error') || text.includes('Something broke')}`);
  }

  console.log('\n--- ERRORS ---');
  console.log('Total errors:', errors.length);
  errors.forEach((e, i) => console.log(`[${i+1}] (${e.route}) [${e.type}] ${e.text}`));

  await browser.close();
})();

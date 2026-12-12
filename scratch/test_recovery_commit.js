const puppeteer = require('puppeteer');

const routes = [
  '/',
  '/about',
  '/work',
  '/contact',
  '/work/mediscan',
  '/work/outreach-os',
  '/work/quelvyn-ai',
  '/work/cloudfile-manager'
];

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push({ url: page.url(), text: msg.text() });
    }
  });

  page.on('pageerror', err => {
    pageErrors.push({ url: page.url(), text: err.toString() });
  });

  console.log('=== TEST 1: HOMEPAGE INITIAL LOAD & PRELOADER ===');
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

  // Initial state right after DOMContentLoaded
  let state0 = await page.evaluate(() => {
    const pre = document.querySelector('.pre');
    return {
      preExists: !!pre,
      text: pre ? pre.innerText.replace(/\s+/g, ' ').trim() : null,
      datasetFound: pre ? pre.dataset.found !== undefined : false,
      datasetOpen: pre ? pre.dataset.open !== undefined : false
    };
  });
  console.log('Homepage at 0s:', JSON.stringify(state0));

  // Wait 4 seconds for preloader animation to complete
  await new Promise(r => setTimeout(r, 4500));

  let state4 = await page.evaluate(() => {
    const pre = document.querySelector('.pre');
    const hero = document.querySelector('#hero');
    const heroLetter = document.querySelector('.hero-letter');
    const nav = document.querySelector('header');
    const letterComp = heroLetter ? window.getComputedStyle(heroLetter) : null;
    return {
      preExists: !!pre,
      preDisplay: pre ? window.getComputedStyle(pre).display : 'none (removed)',
      heroExists: !!hero,
      navExists: !!nav,
      heroLetterPlayState: letterComp?.animationPlayState,
      heroLetterOpacity: letterComp?.opacity,
      bodyOverflow: window.getComputedStyle(document.body).overflow
    };
  });
  console.log('Homepage after 4.5s:', JSON.stringify(state4));

  console.log('\n=== TEST 2: ALL INTERNAL ROUTES ===');
  for (const r of routes.slice(1)) {
    const res = await page.goto(`http://localhost:3000${r}`, { waitUntil: 'domcontentloaded' });
    const status = res.status();
    const title = await page.title();
    console.log(`Route ${r} -> Status ${status}, Title: "${title}"`);
    await new Promise(res => setTimeout(res, 500));
  }

  console.log('\n=== TEST 3: CONSOLE ERRORS & PAGE ERRORS ===');
  console.log('Page errors:', pageErrors.length, pageErrors);
  console.log('Console errors:', consoleErrors.length, consoleErrors);

  await browser.close();
})();

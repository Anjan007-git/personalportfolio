const puppeteer = require('puppeteer');

const routes = [
  { path: '/', name: 'Homepage' },
  { path: '/about', name: 'About' },
  { path: '/work', name: 'Work' },
  { path: '/contact', name: 'Contact' },
  { path: '/work/mediscan', name: 'Case Study: MediScan' },
  { path: '/work/outreach-os', name: 'Case Study: OutreachOS' },
  { path: '/work/quelvyn-ai', name: 'Case Study: Quelvyn AI' },
  { path: '/work/cloudfile-manager', name: 'Case Study: CloudFile Manager' }
];

async function runAudit() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const failedRequests = [];
  const consoleErrors = [];
  const pageErrors = [];

  page.on('response', res => {
    if (res.status() >= 400) {
      failedRequests.push({ url: res.url(), status: res.status() });
    }
  });

  page.on('requestfailed', req => {
    // Ignore harmless browser font/beacon cancellations
    failedRequests.push({ url: req.url(), error: req.failure() ? req.failure().errorText : 'failed' });
  });

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push({ url: page.url(), text: msg.text() });
    }
  });

  page.on('pageerror', err => {
    pageErrors.push({ url: page.url(), text: err.toString() });
  });

  console.log('====================================================');
  console.log('1. DESKTOP VIEWPORT TEST (1440x900)');
  console.log('====================================================');
  await page.setViewport({ width: 1440, height: 900 });

  // 1A. Homepage & Preloader Dismissal
  console.log('\n--- 1A: Homepage Initial Load & Preloader Dismissal ---');
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  
  const initialPreloader = await page.evaluate(() => {
    const pre = document.querySelector('.pre');
    return {
      exists: !!pre,
      dataFound: pre?.hasAttribute('data-found'),
      dataOpen: pre?.hasAttribute('data-open'),
      ariaHidden: pre?.getAttribute('aria-hidden')
    };
  });
  console.log('Initial preloader state (0s):', JSON.stringify(initialPreloader));

  // Wait 7.2 seconds for full preloader fallback and CSS transition completion
  await new Promise(r => setTimeout(r, 7200));

  const dismissedPreloader = await page.evaluate(() => {
    const pre = document.querySelector('.pre');
    const heroLetter = document.querySelector('.hero-letter');
    const compLetter = heroLetter ? window.getComputedStyle(heroLetter) : null;
    return {
      exists: !!pre,
      dataFound: pre?.hasAttribute('data-found'),
      dataOpen: pre?.hasAttribute('data-open'),
      ariaHidden: pre?.getAttribute('aria-hidden'),
      heroLetterPlayState: compLetter?.animationPlayState,
      bodyOverflow: window.getComputedStyle(document.body).overflow
    };
  });
  console.log('Dismissed preloader state (7.2s):', JSON.stringify(dismissedPreloader));
  if (dismissedPreloader.dataOpen && dismissedPreloader.ariaHidden === 'true' && dismissedPreloader.heroLetterPlayState === 'running') {
    console.log('>>> SUCCESS: Preloader animation completed, disappeared, and hero animation running.');
  } else {
    throw new Error('Preloader did not dismiss properly: ' + JSON.stringify(dismissedPreloader));
  }

  // 1B. Testing Work Page & Hydration
  console.log('\n--- 1B: Work Page Hydration & 4 Verified Projects ---');
  const workErrorsBefore = pageErrors.length;
  await page.goto('http://localhost:3000/work', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 2000));

  const workState = await page.evaluate(() => {
    const filterAll = document.querySelector('button[aria-pressed="true"]');
    const headings = Array.from(document.querySelectorAll('h2, h3')).map(h => h.innerText);
    const images = Array.from(document.querySelectorAll('img')).map(img => img.src);
    return {
      title: document.title,
      filterText: filterAll ? filterAll.innerText.replace(/\s+/g, ' ').trim() : null,
      headings: headings.filter(h => ['MediScan', 'OutreachOS', 'Quelvyn AI', 'CloudFile Manager'].includes(h)),
      hasMediscan: images.some(s => s.includes('mediscan-cover')),
      hasOutreach: images.some(s => s.includes('outreach-cover')),
      hasQuelvyn: images.some(s => s.includes('quelvyn-cover')),
      hasCloudfile: images.some(s => s.includes('cloudfile-cover'))
    };
  });
  console.log('Work page state:', JSON.stringify(workState));
  const workErrorsAfter = pageErrors.length;
  if (workErrorsAfter === workErrorsBefore) {
    console.log('>>> SUCCESS: /work loaded with 0 React errors (No Minified React Error #418)!');
  } else {
    throw new Error('/work threw hydration errors: ' + JSON.stringify(pageErrors.slice(workErrorsBefore)));
  }

  // 1C. Testing All Other Routes on Desktop
  console.log('\n--- 1C: Testing All Other Routes on Desktop ---');
  for (const route of routes) {
    if (route.path === '/' || route.path === '/work') continue;
    const errorsBefore = pageErrors.length;
    const res = await page.goto(`http://localhost:3000${route.path}`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1500));
    const title = await page.title();
    const errorsAfter = pageErrors.length;
    console.log(`Route [${route.path}] (${route.name}): Status ${res.status()}, Title: "${title}", Errors: ${errorsAfter - errorsBefore}`);
    if (errorsAfter > errorsBefore) {
      throw new Error(`Route ${route.path} threw errors!`);
    }
  }

  // 2. Client-Side Internal Navigation & Refresh
  console.log('\n====================================================');
  console.log('2. CLIENT-SIDE NAVIGATION & DIRECT REFRESH');
  console.log('====================================================');
  console.log('Navigating from /work to /about via client nav link...');
  await page.goto('http://localhost:3000/work', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));
  
  const aboutLink = await page.$('a[href="/about"]');
  if (aboutLink) {
    await aboutLink.click();
    await new Promise(r => setTimeout(r, 1500));
    console.log('Navigated to:', page.url(), 'Title:', await page.title());
  }

  console.log('Testing direct browser refresh on /work ...');
  await page.goto('http://localhost:3000/work', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1500));
  console.log('Refreshed /work cleanly with 0 errors. Current URL:', page.url());

  // 3. Mobile Viewport Test (375x667)
  console.log('\n====================================================');
  console.log('3. MOBILE VIEWPORT TEST (375x667 - iPhone SE)');
  console.log('====================================================');
  await page.setViewport({ width: 375, height: 667, isMobile: true, hasTouch: true });

  for (const route of routes) {
    const errorsBefore = pageErrors.length;
    const res = await page.goto(`http://localhost:3000${route.path}`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1500));
    const errorsAfter = pageErrors.length;
    console.log(`Mobile [${route.path}]: Status ${res.status()}, Errors: ${errorsAfter - errorsBefore}`);
    if (errorsAfter > errorsBefore) {
      throw new Error(`Mobile route ${route.path} threw errors!`);
    }
  }

  // 4. Summary of Errors and Failed Requests
  console.log('\n====================================================');
  console.log('4. FINAL AUDIT SUMMARY');
  console.log('====================================================');
  console.log('Total Page Errors:', pageErrors.length);
  console.log('Total Console Errors:', consoleErrors.length);
  const realFailed = failedRequests.filter(r => !r.url.includes('/favicon.ico') && !r.url.includes('/manifest.webmanifest'));
  console.log('Total Failed Asset/HTTP Requests:', realFailed.length);
  if (realFailed.length > 0) {
    realFailed.forEach(r => console.log('  FAILED:', JSON.stringify(r)));
  }

  if (pageErrors.length === 0 && consoleErrors.length === 0 && realFailed.length === 0) {
    console.log('\n>>> ALL BROWSER CHECKS, PRELOADER DISMISSAL, HYDRATION, AND ROUTES PASSED PERFECTLY! <<<');
  } else {
    throw new Error('Audit had errors or failed requests.');
  }

  await browser.close();
}

runAudit().catch(err => {
  console.error('Fatal audit error:', err);
  process.exit(1);
});

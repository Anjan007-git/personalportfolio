module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

const BASE_URL = 'http://localhost:3000';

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
  let totalErrors = 0;

  const consoleErrors = [];
  const failedRequests = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push({ url: page.url(), text: msg.text() });
    }
  });

  page.on('pageerror', err => {
    consoleErrors.push({ url: page.url(), text: err.toString() });
  });

  page.on('requestfailed', req => {
    failedRequests.push({ pageUrl: page.url(), reqUrl: req.url(), error: req.failure().errorText });
  });

  page.on('response', res => {
    if (res.status() >= 400 && !res.url().includes('favicon.ico')) {
      failedRequests.push({ pageUrl: page.url(), reqUrl: res.url(), status: res.status() });
    }
  });

  console.log('=== 1. TESTING ALL 8 ROUTES & PDFS ===');
  for (const route of routes) {
    const resp = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'domcontentloaded', timeout: 10000 });
    const status = resp.status();
    console.log(`  ${route} -> HTTP Status: ${status}`);
    if (status !== 200) {
      console.error(`  FAIL: Unexpected status ${status} on ${route}`);
      totalErrors++;
    }
    await new Promise(r => setTimeout(r, 600));
  }

  // Check PDFs
  for (const pdf of ['/anjan-prajapati-cv.pdf', '/resume.pdf']) {
    const resp = await page.goto(`${BASE_URL}${pdf}`, { waitUntil: 'domcontentloaded', timeout: 10000 });
    console.log(`  ${pdf} -> HTTP Status: ${resp.status()}`);
    if (resp.status() !== 200) {
      console.error(`  FAIL: ${pdf} returned ${resp.status()}`);
      totalErrors++;
    }
  }

  console.log('\n=== 2. VERIFYING ABOUT PAGE CONTENT & ELEMENTS ===');
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`${BASE_URL}/about`, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));

  const aboutVerification = await page.evaluate(() => {
    const bodyText = document.body.innerText;
    return {
      hasAnjan: bodyText.includes('Anjan Prajapati'),
      hasTanish: bodyText.includes('Tanish'),
      hasBhavsar: bodyText.includes('Bhavsar'),
      hasAP04: bodyText.includes('(AP® — 04)') || bodyText.includes('AP®'),
      hasTB04: bodyText.includes('TB®'),
      has770: bodyText.includes('7.70'),
      has904: bodyText.includes('9.04'),
      hasLenovo: bodyText.includes('Lenovo'),
      hasOpenSourceAI: bodyText.includes('Open source AI & developer tools'),
      hasGuitar: bodyText.includes('Electric guitar'),
      hasAstrophotography: bodyText.includes('Astrophotography'),
      hasErrorPage: bodyText.includes('Something broke')
    };
  });
  console.log('About page verification results:', aboutVerification);
  if (!aboutVerification.hasAnjan) { console.error('FAIL: Anjan not found on About page'); totalErrors++; }
  if (aboutVerification.hasTanish) { console.error('FAIL: Tanish found on About page'); totalErrors++; }
  if (aboutVerification.hasTB04) { console.error('FAIL: TB® found on About page'); totalErrors++; }
  if (!aboutVerification.has770) { console.error('FAIL: 7.70 CGPA not found on About page'); totalErrors++; }
  if (aboutVerification.has904) { console.error('FAIL: 9.04 CGPA found on About page'); totalErrors++; }
  if (aboutVerification.hasGuitar) { console.error('FAIL: Electric guitar found on About page'); totalErrors++; }
  if (aboutVerification.hasAstrophotography) { console.error('FAIL: Astrophotography found on About page'); totalErrors++; }
  if (aboutVerification.hasErrorPage) { console.error('FAIL: Error page displayed on About!'); totalErrors++; }

  console.log('\n=== 3. VERIFYING WORK PAGE CONTENT ===');
  await page.goto(`${BASE_URL}/work`, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));
  const workVerification = await page.evaluate(() => {
    const h1 = document.querySelector('h1')?.innerText;
    const bodyText = document.body.innerText;
    return {
      h1,
      hasWork04: h1?.includes('04') || h1?.includes('4'),
      hasWork10: h1?.includes('10'),
      hasMediScan: bodyText.includes('MediScan'),
      hasOutreachOS: bodyText.includes('OutreachOS'),
      hasQuelvyn: bodyText.includes('Quelvyn AI'),
      hasCloudFile: bodyText.includes('CloudFile Manager'),
      hasErrorPage: bodyText.includes('Something broke')
    };
  });
  console.log('Work page verification results:', workVerification);
  if (workVerification.hasWork10) { console.error('FAIL: Work page h1 still has (10)!'); totalErrors++; }
  if (!workVerification.hasMediScan || !workVerification.hasOutreachOS || !workVerification.hasQuelvyn || !workVerification.hasCloudFile) {
    console.error('FAIL: Missing projects on Work page');
    totalErrors++;
  }
  if (workVerification.hasErrorPage) { console.error('FAIL: Error page displayed on Work!'); totalErrors++; }

  console.log('\n=== 4. VERIFYING HOMEPAGE CONTENT & DECK SUBTITLES ===');
  await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));
  const homeVerification = await page.evaluate(() => {
    const bodyText = document.body.innerText;
    return {
      hasMediScanSubtitle: bodyText.includes('AI-Powered Health Application'),
      hasOutreachSubtitle: bodyText.includes('AI-Powered Outreach & CRM Platform'),
      hasQuelvynSubtitle: bodyText.includes('Agentic AI Platform'),
      hasCloudFileSubtitle: bodyText.includes('Cloud-Based File Management Platform'),
      hasGenericFrontendRole: bodyText.includes('Frontend & Full Stack Developer'),
      hasGenericFullStackRole: bodyText.includes('Full Stack Developer'),
      hasErrorPage: bodyText.includes('Something broke')
    };
  });
  console.log('Home page verification results:', homeVerification);
  if (!homeVerification.hasMediScanSubtitle) { console.error('FAIL: MediScan subtitle missing'); totalErrors++; }
  if (!homeVerification.hasOutreachSubtitle) { console.error('FAIL: OutreachOS subtitle missing'); totalErrors++; }
  if (!homeVerification.hasQuelvynSubtitle) { console.error('FAIL: Quelvyn AI subtitle missing'); totalErrors++; }
  if (!homeVerification.hasCloudFileSubtitle) { console.error('FAIL: CloudFile Manager subtitle missing'); totalErrors++; }
  if (homeVerification.hasGenericFrontendRole) { console.error('FAIL: Generic Frontend role found on Home'); totalErrors++; }
  if (homeVerification.hasErrorPage) { console.error('FAIL: Error page displayed on Home!'); totalErrors++; }

  console.log('\n=== 5. RESPONSIVE VIEWPORT TESTING ===');
  const viewports = [
    { name: 'Desktop 1920x1080', width: 1920, height: 1080 },
    { name: 'Desktop 1440x900', width: 1440, height: 900 },
    { name: 'Tablet 1024x768', width: 1024, height: 768 },
    { name: 'Tablet 768x1024', width: 768, height: 1024 },
    { name: 'Mobile 430x932 (iPhone 14 Pro Max)', width: 430, height: 932 },
    { name: 'Mobile 390x844 (iPhone 12/13/14)', width: 390, height: 844 },
    { name: 'Mobile 375x812 (iPhone X/11 Pro)', width: 375, height: 812 }
  ];

  for (const vp of viewports) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    console.log(`  Viewport ${vp.name}: horizontal overflow = ${overflow}`);
    if (overflow) {
      console.warn(`    Warning: horizontal overflow on ${vp.name}`);
    }
  }

  console.log('\n=== CONSOLE ERRORS & FAILED REQUESTS SUMMARY ===');
  console.log(`Total console errors: ${consoleErrors.length}`);
  if (consoleErrors.length > 0) {
    consoleErrors.forEach((e, i) => console.log(`  [Error ${i + 1}] (${e.url}): ${e.text}`));
  }
  console.log(`Total failed requests: ${failedRequests.length}`);
  if (failedRequests.length > 0) {
    failedRequests.forEach((r, i) => console.log(`  [Failed Req ${i + 1}] (${r.pageUrl}): ${r.reqUrl} -> ${r.status || r.error}`));
  }

  await browser.close();

  if (totalErrors === 0 && consoleErrors.length === 0 && failedRequests.length === 0) {
    console.log('\n>>> ALL PUPPETEER TESTS PASSED WITH 0 ERRORS! <<<');
  } else {
    console.log(`\nTests completed with totalErrors = ${totalErrors}, consoleErrors = ${consoleErrors.length}, failedRequests = ${failedRequests.length}.`);
  }
})();

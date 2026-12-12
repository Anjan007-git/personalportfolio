module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

const BASE_URL = 'https://personalportfolioz.vercel.app';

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
    failedRequests.push({ pageUrl: page.url(), reqUrl: req.url(), error: req.failure()?.errorText });
  });

  page.on('response', res => {
    if (res.status() >= 400 && !res.url().includes('favicon.ico')) {
      failedRequests.push({ pageUrl: page.url(), reqUrl: res.url(), status: res.status() });
    }
  });

  console.log('=== 1. TESTING ALL 8 LIVE PRODUCTION ROUTES & PDFS ===');
  for (const route of routes) {
    const resp = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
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
    const resp = await page.goto(`${BASE_URL}${pdf}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    console.log(`  ${pdf} -> HTTP Status: ${resp.status()}`);
    if (resp.status() !== 200) {
      console.error(`  FAIL: ${pdf} returned ${resp.status()}`);
      totalErrors++;
    }
  }

  console.log('\n=== 2. VERIFYING LIVE ABOUT PAGE CONTENT ===');
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`${BASE_URL}/about`, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1200));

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
      hasClientSideException: bodyText.includes('Application error') || bodyText.includes('client-side exception')
    };
  });
  console.log('Live About page verification results:', aboutVerification);
  if (!aboutVerification.hasAnjan) { console.error('FAIL: Anjan not found on live About page'); totalErrors++; }
  if (aboutVerification.hasTanish) { console.error('FAIL: Tanish found on live About page'); totalErrors++; }
  if (aboutVerification.hasTB04) { console.error('FAIL: TB® found on live About page'); totalErrors++; }
  if (!aboutVerification.has770) { console.error('FAIL: 7.70 CGPA not found on live About page'); totalErrors++; }
  if (aboutVerification.has904) { console.error('FAIL: 9.04 CGPA found on live About page'); totalErrors++; }
  if (aboutVerification.hasGuitar) { console.error('FAIL: Electric guitar found on live About page'); totalErrors++; }
  if (aboutVerification.hasAstrophotography) { console.error('FAIL: Astrophotography found on live About page'); totalErrors++; }
  if (aboutVerification.hasClientSideException) { console.error('FAIL: Client-side exception found on live About page!'); totalErrors++; }

  console.log('\n=== 3. VERIFYING LIVE WORK PAGE CONTENT ===');
  await page.goto(`${BASE_URL}/work`, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1200));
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
      hasClientSideException: bodyText.includes('Application error') || bodyText.includes('client-side exception')
    };
  });
  console.log('Live Work page verification results:', workVerification);
  if (workVerification.hasWork10) { console.error('FAIL: Live Work page h1 still has (10)!'); totalErrors++; }
  if (!workVerification.hasMediScan || !workVerification.hasOutreachOS || !workVerification.hasQuelvyn || !workVerification.hasCloudFile) {
    console.error('FAIL: Missing projects on live Work page');
    totalErrors++;
  }
  if (workVerification.hasClientSideException) { console.error('FAIL: Client-side exception on live Work page!'); totalErrors++; }

  console.log('\n=== 4. VERIFYING LIVE HOMEPAGE CONTENT ===');
  await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1200));
  const homeVerification = await page.evaluate(() => {
    const bodyText = document.body.innerText;
    return {
      hasMediScanSubtitle: bodyText.includes('AI-Powered Health Application'),
      hasOutreachSubtitle: bodyText.includes('AI-Powered Outreach & CRM Platform'),
      hasQuelvynSubtitle: bodyText.includes('Agentic AI Platform'),
      hasCloudFileSubtitle: bodyText.includes('Cloud-Based File Management Platform'),
      hasGenericFrontendRole: bodyText.includes('Frontend & Full Stack Developer'),
      hasGenericFullStackRole: bodyText.includes('Full Stack Developer'),
      hasClientSideException: bodyText.includes('Application error') || bodyText.includes('client-side exception')
    };
  });
  console.log('Live Home page verification results:', homeVerification);
  if (!homeVerification.hasMediScanSubtitle) { console.error('FAIL: MediScan subtitle missing on live Home'); totalErrors++; }
  if (!homeVerification.hasOutreachSubtitle) { console.error('FAIL: OutreachOS subtitle missing on live Home'); totalErrors++; }
  if (!homeVerification.hasQuelvynSubtitle) { console.error('FAIL: Quelvyn AI subtitle missing on live Home'); totalErrors++; }
  if (!homeVerification.hasCloudFileSubtitle) { console.error('FAIL: CloudFile Manager subtitle missing on live Home'); totalErrors++; }
  if (homeVerification.hasGenericFrontendRole) { console.error('FAIL: Generic Frontend role found on live Home'); totalErrors++; }
  if (homeVerification.hasClientSideException) { console.error('FAIL: Client-side exception on live Home page!'); totalErrors++; }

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

  if (totalErrors === 0 && !aboutVerification.hasClientSideException && !workVerification.hasClientSideException && !homeVerification.hasClientSideException) {
    console.log('\n>>> LIVE VERCEL PRODUCTION VERIFICATION PASSED WITH FLYING COLORS! <<<');
  } else {
    console.log(`\nLive tests finished with ${totalErrors} errors.`);
  }
})();

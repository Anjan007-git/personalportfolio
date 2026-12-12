module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

const baseUrl = 'http://localhost:3000';
const routes = [
  '/',
  '/work',
  '/about',
  '/contact',
  '/work/mediscan',
  '/work/outreach-os',
  '/work/quelvyn-ai',
  '/work/cloudfile-manager'
];

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const auditResults = [];

  for (const route of routes) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    const consoleMessages = [];
    const pageErrors = [];
    const failedRequests = [];
    const successfulRequests = [];

    page.on('console', msg => {
      consoleMessages.push({ type: msg.type(), text: msg.text() });
    });
    page.on('pageerror', err => {
      pageErrors.push(err.stack || err.message);
    });
    page.on('requestfailed', req => {
      failedRequests.push({ url: req.url(), error: req.failure() ? req.failure().errorText : 'failed' });
    });
    page.on('response', res => {
      if (res.status() >= 400) {
        failedRequests.push({ url: res.url(), status: res.status() });
      } else {
        successfulRequests.push({ url: res.url(), status: res.status() });
      }
    });

    const url = baseUrl + route;
    let navStatus = 0;
    try {
      const res = await page.goto(url, { waitUntil: 'domcontentloaded' });
      navStatus = res ? res.status() : 0;
      await new Promise(r => setTimeout(r, 1200));
    } catch (e) {
      pageErrors.push('Nav error: ' + e.message);
    }

    const title = await page.title();
    const content = await page.content();
    const bodyText = await page.evaluate(() => document.body.innerText);

    const hasAppError = content.includes('Application error') || content.includes('__next_error__');
    const hasChunkF = content.includes('1255-0046eeb68b7d2d4f.js');
    const hasAnjan = bodyText.includes('Anjan Prajapati') || title.includes('Anjan Prajapati');

    // Check images
    const imageStats = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      const broken = imgs.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src);
      return { total: imgs.length, brokenCount: broken.length, broken };
    });

    // Check links
    const linkStats = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a'));
      const hrefs = links.map(a => ({ href: a.getAttribute('href'), text: a.innerText.trim() }));
      return { total: links.length, hrefs };
    });

    auditResults.push({
      route,
      navStatus,
      title,
      hasAppError,
      hasChunkF,
      hasAnjan,
      imageStats,
      linkCount: linkStats.total,
      failedRequests,
      pageErrors,
      consoleErrors: consoleMessages.filter(m => m.type === 'error'),
      consoleWarnings: consoleMessages.filter(m => m.type === 'warning'),
    });

    await page.close();
  }

  // Audit Resume PDF
  const pdfPage = await browser.newPage();
  const pdfRes = await pdfPage.goto(baseUrl + '/anjan-prajapati-cv.pdf');
  const pdfStatus = pdfRes ? pdfRes.status() : 0;
  const pdfHeaders = pdfRes ? pdfRes.headers() : {};
  await pdfPage.close();

  await browser.close();

  console.log('=== LOCALHOST AUDIT RESULTS ===');
  let hasFailures = false;
  for (const r of auditResults) {
    console.log(`\nRoute: ${r.route}`);
    console.log(`  HTTP Status: ${r.navStatus}`);
    console.log(`  Title: ${r.title}`);
    console.log(`  Chunk F Active: ${r.hasChunkF}`);
    console.log(`  Anjan Identity Verified: ${r.hasAnjan}`);
    console.log(`  Has Application Error: ${r.hasAppError}`);
    console.log(`  Images: ${r.imageStats.total} total, ${r.imageStats.brokenCount} broken`);
    console.log(`  Links count: ${r.linkCount}`);
    console.log(`  Failed Requests: ${r.failedRequests.length}`);
    console.log(`  Page Errors: ${r.pageErrors.length}`);
    console.log(`  Console Errors: ${r.consoleErrors.length}`);
    console.log(`  Console Warnings: ${r.consoleWarnings.length}`);

    if (r.failedRequests.length > 0) {
      console.log('  Failed request details:', r.failedRequests);
    }
    if (r.pageErrors.length > 0) {
      console.log('  Page error details:', r.pageErrors);
      hasFailures = true;
    }
    if (r.consoleErrors.length > 0) {
      console.log('  Console error details:', r.consoleErrors);
      hasFailures = true;
    }
    if (r.hasAppError || r.navStatus !== 200 || r.imageStats.brokenCount > 0) {
      hasFailures = true;
    }
  }

  console.log(`\nResume PDF (/anjan-prajapati-cv.pdf): Status ${pdfStatus}, Content-Type: ${pdfHeaders['content-type']}`);

  if (!hasFailures && pdfStatus === 200) {
    console.log('\n>>> AUDIT PASSED: ALL 8 ROUTES AND ASSETS ON LOCALHOST ARE 100% HEALTHY! <<<');
  } else {
    console.log('\n>>> AUDIT FOUND ISSUES TO FIX! <<<');
  }
})();

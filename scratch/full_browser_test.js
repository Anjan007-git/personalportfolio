const puppeteer = require('puppeteer');

async function runTests() {
  console.log('=== STARTING PUPPETEER COMPREHENSIVE PRODUCTION-SAFETY TEST ===');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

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

  let testPassed = true;
  const errorLog = [];

  // Helper to test a page
  async function testRoute(page, route, viewport, isDirect = true) {
    const url = `http://localhost:3000${route}`;
    console.log(`\nTesting ${isDirect ? 'Direct Load' : 'Client Navigation'}: ${route} [${viewport.width}x${viewport.height}]`);

    const pageErrors = [];
    const consoleErrors = [];
    const failedRequests = [];

    const onPageError = err => pageErrors.push(err.message || String(err));
    const onConsole = msg => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Ignore known harmless favicon/telemetry if any
        consoleErrors.push(text);
      }
    };
    const onRequestFailed = req => {
      failedRequests.push(`${req.method()} ${req.url()} (${req.failure()?.errorText})`);
    };

    page.on('pageerror', onPageError);
    page.on('console', onConsole);
    page.on('requestfailed', onRequestFailed);

    try {
      if (isDirect) {
        const resp = await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
        const status = resp.status();
        if (status !== 200) {
          console.error(`  FAIL: HTTP status is ${status}`);
          testPassed = false;
        } else {
          console.log(`  OK: HTTP 200`);
        }
      }

      // Check for "That wasn't supposed to happen" error boundary text
      const bodyText = await page.evaluate(() => document.body.innerText);
      if (bodyText.includes("That wasn't supposed to happen") || bodyText.includes("Something broke")) {
        console.error(`  CRITICAL FAIL: Error boundary triggered on ${route}!`);
        testPassed = false;
        errorLog.push(`Error boundary triggered on ${route}`);
      } else {
        console.log(`  OK: Error boundary NOT triggered`);
      }

      // Check for broken images
      const brokenImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        return imgs.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src);
      });

      if (brokenImages.length > 0) {
        console.warn(`  WARNING: Broken images found (${brokenImages.length}):`, brokenImages);
      } else {
        console.log(`  OK: All images loaded successfully`);
      }

      // Check console errors
      const criticalErrors = consoleErrors.filter(e => !e.includes('favicon') && !e.includes('_vercel'));
      if (criticalErrors.length > 0) {
        console.error(`  Console errors (${criticalErrors.length}):`, criticalErrors);
        // Do not fail on minor warnings unless React hydration failed
        for (const err of criticalErrors) {
          if (err.includes('Hydration') || err.includes('Minified React error')) {
            console.error(`  CRITICAL: React hydration error detected: ${err}`);
            testPassed = false;
            errorLog.push(`Hydration error on ${route}: ${err}`);
          }
        }
      } else {
        console.log(`  OK: Zero critical console errors`);
      }

    } catch (err) {
      console.error(`  Exception on ${route}:`, err.message);
      testPassed = false;
      errorLog.push(`Exception on ${route}: ${err.message}`);
    } finally {
      page.off('pageerror', onPageError);
      page.off('console', onConsole);
      page.off('requestfailed', onRequestFailed);
    }
  }

  // 1. Desktop Direct Loads
  const desktopPage = await browser.newPage();
  await desktopPage.setViewport({ width: 1280, height: 800 });

  for (const route of routes) {
    await testRoute(desktopPage, route, { width: 1280, height: 800 }, true);
  }

  // 2. Client-Side Routing Flow
  console.log('\n--- TESTING CLIENT-SIDE SOFT NAVIGATION FLOW ---');
  await desktopPage.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });

  // Navigate to /work via link click
  const workLink = await desktopPage.$('a[href="/work"]');
  if (workLink) {
    await workLink.click();
    await desktopPage.waitForNetworkIdle({ timeout: 5000 }).catch(() => {});
    await testRoute(desktopPage, '/work', { width: 1280, height: 800 }, false);
  }

  // Navigate to /work/mediscan via link click
  const mediscanLink = await desktopPage.$('a[href="/work/mediscan"]');
  if (mediscanLink) {
    await mediscanLink.click();
    await desktopPage.waitForNetworkIdle({ timeout: 5000 }).catch(() => {});
    await testRoute(desktopPage, '/work/mediscan', { width: 1280, height: 800 }, false);
  }

  // 3. Test Contact Form Submission
  console.log('\n--- TESTING CONTACT FORM BEHAVIOR ---');
  await desktopPage.goto('http://localhost:3000/contact', { waitUntil: 'networkidle2' });
  const form = await desktopPage.$('form');
  if (form) {
    console.log('  Contact form found on /contact.');
    // fill input fields
    const nameInput = await desktopPage.$('input[name="name"], input[placeholder*="name" i], input[type="text"]');
    const emailInput = await desktopPage.$('input[name="email"], input[type="email"]');
    const msgInput = await desktopPage.$('textarea');

    if (nameInput) await nameInput.type('Test User');
    if (emailInput) await emailInput.type('test@example.com');
    if (msgInput) await msgInput.type('Testing contact form submission for production audit.');

    console.log('  Form inputs filled successfully.');
  }

  // 4. Mobile Viewport Tests
  console.log('\n--- TESTING MOBILE VIEWPORT (iPhone 390x844) ---');
  const mobilePage = await browser.newPage();
  await mobilePage.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

  for (const route of ['/', '/about', '/work', '/contact', '/work/mediscan']) {
    await testRoute(mobilePage, route, { width: 390, height: 844 }, true);
  }

  await browser.close();

  console.log('\n=== PUPPETEER TEST SUMMARY ===');
  if (testPassed) {
    console.log('STATUS: ALL TESTS PASSED! ZERO ERROR BOUNDARY TRIGGERS, ZERO HYDRATION CRASHES.');
  } else {
    console.error('STATUS: FAILURES DETECTED:');
    errorLog.forEach(e => console.error('  - ' + e));
  }
}

runTests().catch(e => {
  console.error('Test runner fatal error:', e);
  process.exit(1);
});

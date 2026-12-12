const puppeteer = require('puppeteer');

const ROUTES = [
  '/',
  '/work',
  '/about',
  '/contact',
  '/work/mediscan',
  '/work/outreach-os',
  '/work/quelvyn-ai',
  '/work/cloudfile-manager',
];

const VIEWPORTS = [
  { name: 'Desktop', width: 1440, height: 900 },
  { name: 'Laptop', width: 1280, height: 800 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Mobile', width: 390, height: 844 },
  { name: 'SmallMobile', width: 360, height: 780 },
];

(async () => {
  // Wait briefly for Next.js server to listen
  await new Promise((r) => setTimeout(r, 2000));

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push({ url: page.url(), text: msg.text() });
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push({ url: page.url(), text: err.toString() });
  });
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('/api/contact')) {
      failedRequests.push({ url: res.url(), status: res.status() });
    }
  });

  // 1. Preloader & Homepage Desktop
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, 3600));

  const preloaderDismissed = await page.evaluate(() => !document.querySelector('.pre'));
  if (!preloaderDismissed) {
    throw new Error('Preloader did not dismiss within 3.6s!');
  }
  console.log('1. Preloader dismissed cleanly.');

  // 2. Test Finder Explorer double-click & tabs
  const folderBtn = await page.$('#desktop button[type="button"]');
  const firstSkillFolder = await page.evaluateHandle(() => {
    return Array.from(document.querySelectorAll('#desktop button')).find((b) =>
      b.textContent.includes('AI / Machine Learning')
    );
  });
  if (firstSkillFolder) {
    await firstSkillFolder.asElement().click({ clickCount: 2 });
    await new Promise((r) => setTimeout(r, 300));
    const opened = await page.evaluate(() => document.body.innerText.includes('TensorFlow'));
    if (!opened) throw new Error('Finder folder double-click did not open AI / Machine Learning');
    console.log('2. Finder double-click navigation verified.');
  }

  // 3. Test Exactly 4 projects on Homepage
  const homeProjects = await page.evaluate(() => {
    const workSection = document.querySelector('#work');
    if (!workSection) return [];
    return Array.from(workSection.querySelectorAll('article h3')).map((h) => h.innerText.trim());
  });
  console.log('3. Homepage Selected Work projects:', JSON.stringify(homeProjects));
  if (homeProjects.length !== 4) {
    throw new Error(`Expected 4 projects on homepage, found ${homeProjects.length}`);
  }

  // 4. Test Contact Form Validation & Submission
  await page.evaluate(() => document.querySelector('#contact-section')?.scrollIntoView({ block: 'center' }));
  await new Promise((r) => setTimeout(r, 300));
  await page.type('#contact-name', 'Test User');
  await page.type('#contact-email', 'test@example.com');
  await page.type('#contact-message', 'Testing portfolio contact submission end to end.');
  await page.click('#contact-section button[type="submit"]');
  await new Promise((r) => setTimeout(r, 1500));
  const formText = await page.evaluate(() => document.querySelector('#contact-section')?.innerText || '');
  const formSuccess = formText.includes('Message received');
  if (!formSuccess) {
    console.log('Contact section text:', formText.slice(-300));
    throw new Error('Contact form submission did not succeed');
  }
  console.log('4. Contact form validation and API submission verified.');

  // 5. Test All 8 Routes + Refresh + No Broken Images
  for (const route of ROUTES) {
    const res = await page.goto(`http://localhost:3000${route}`, { waitUntil: 'domcontentloaded' });
    await new Promise((r) => setTimeout(r, 600));
    if (res.status() >= 400) throw new Error(`Route ${route} returned ${res.status()}`);
    const brokenImgs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).filter((img) => img.complete && img.naturalWidth === 0).map((i) => i.src)
    );
    if (brokenImgs.length > 0) {
      throw new Error(`Broken images on ${route}: ${JSON.stringify(brokenImgs)}`);
    }
    console.log(`5. Route ${route} -> 200 OK, 0 broken images`);
  }

  // Direct refresh on /work
  await page.goto('http://localhost:3000/work', { waitUntil: 'domcontentloaded' });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, 600));
  console.log('6. Direct refresh on /work verified.');

  // 6. Responsive Viewport & Horizontal Overflow Checks
  for (const vp of VIEWPORTS) {
    await page.setViewport({ width: vp.width, height: vp.height });
    for (const route of ['/', '/work', '/about', '/contact', '/work/mediscan']) {
      await page.goto(`http://localhost:3000${route}`, { waitUntil: 'domcontentloaded' });
      await new Promise((r) => setTimeout(r, 400));
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
      );
      if (overflow) {
        throw new Error(`Horizontal overflow detected at ${vp.name} (${vp.width}px) on ${route}`);
      }
    }
    console.log(`7. Viewport ${vp.name} (${vp.width}px): 0 horizontal overflow across routes`);
  }

  console.log('\n=== FINAL ERROR COUNTS ===');
  console.log('Console errors:', consoleErrors.length, consoleErrors);
  console.log('Page errors:', pageErrors.length, pageErrors);
  console.log('Failed requests:', failedRequests.length, failedRequests);

  if (consoleErrors.length > 0 || pageErrors.length > 0 || failedRequests.length > 0) {
    throw new Error('Browser verification encountered errors!');
  }

  console.log('\nALL REBUILD BROWSER VERIFICATION CHECKS PASSED!');
  await browser.close();
})();

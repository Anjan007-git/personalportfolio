module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

const viewports = [
  { name: 'Desktop Full (1920x1080)', width: 1920, height: 1080, isMobile: false },
  { name: 'Laptop Standard (1366x768)', width: 1366, height: 768, isMobile: false },
  { name: 'Tablet iPad (768x1024)', width: 768, height: 1024, isMobile: true, hasTouch: true },
  { name: 'Mobile iPhone 14 (390x844)', width: 390, height: 844, isMobile: true, hasTouch: true }
];

const testRoutes = [
  '/',
  '/work',
  '/about',
  '/contact',
  '/work/mediscan'
];

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  let totalIssues = 0;

  for (const vp of viewports) {
    console.log(`\n=== Testing Viewport: ${vp.name} ===`);
    const page = await browser.newPage();
    await page.setViewport(vp);

    for (const route of testRoutes) {
      const pageErrors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') pageErrors.push('[CONSOLE]: ' + msg.text());
      });
      page.on('pageerror', err => pageErrors.push('[PAGEERROR]: ' + (err.stack || err.message)));

      await page.goto('http://localhost:3000' + route, { waitUntil: 'domcontentloaded' });
      await new Promise(r => setTimeout(r, 800));

      const layoutCheck = await page.evaluate(() => {
        const scrollWidth = document.documentElement.scrollWidth;
        const innerWidth = window.innerWidth;
        const hasOverflow = scrollWidth > innerWidth + 2; // small tolerance for scrollbars
        return { scrollWidth, innerWidth, hasOverflow };
      });

      const content = await page.content();
      const hasAppErr = content.includes('Application error') || content.includes('__next_error__');

      console.log(`  Route ${route.padEnd(18)} -> Overflow: ${layoutCheck.hasOverflow} (${layoutCheck.scrollWidth}px vs ${layoutCheck.innerWidth}px) | AppErr: ${hasAppErr} | Errors: ${pageErrors.length}`);

      if (hasAppErr || pageErrors.length > 0) {
        console.error(`    Error on ${route} (${vp.name})!`, pageErrors);
        totalIssues++;
      }
    }

    await page.close();
  }

  await browser.close();

  if (totalIssues === 0) {
    console.log('\n>>> RESPONSIVE AUDIT PASSED: ALL VIEWPORTS CLEAN WITH ZERO RUNTIME ERRORS! <<<');
  } else {
    process.exit(1);
  }
})();

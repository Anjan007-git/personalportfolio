const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const logs = [];
  page.on('console', msg => logs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => logs.push(`[PAGEERROR] ${err.toString()}`));

  // Inject hook into window.setTimeout and performance.now
  await page.evaluateOnNewDocument(() => {
    window.__preloaderLogs = [];
    const origSetTimeout = window.setTimeout;
    window.setTimeout = function(fn, delay, ...args) {
      if (delay > 0) {
        window.__preloaderLogs.push(`setTimeout called with delay: ${delay}`);
      }
      return origSetTimeout(fn, delay, ...args);
    };
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  const recorded = await page.evaluate(() => {
    return {
      timeouts: window.__preloaderLogs,
      hasReducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    };
  });

  console.log('Recorded info:', JSON.stringify(recorded, null, 2));
  console.log('Logs:');
  logs.forEach(l => console.log(l));

  await browser.close();
})();

module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const userAgents = [
    { name: 'Windows Chrome', ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', vp: { width: 1536, height: 864 } },
    { name: 'iPhone Safari', ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1', vp: { width: 393, height: 852, isMobile: true, hasTouch: true } },
    { name: 'Android Chrome', ua: 'Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.135 Mobile Safari/537.36', vp: { width: 412, height: 915, isMobile: true, hasTouch: true } },
    { name: 'Mac Safari', ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15', vp: { width: 1440, height: 900 } }
  ];

  for (const cfg of userAgents) {
    const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setUserAgent(cfg.ua);
    await page.setViewport(cfg.vp);

    const errs = [];
    page.on('console', m => { if (m.type() === 'error') errs.push('[CONSOLE] ' + m.text()); });
    page.on('pageerror', e => errs.push('[PAGEERROR] ' + (e.stack || e.message)));

    console.log(`\n=== Testing ${cfg.name} on https://personalportfoliozz.vercel.app/ ===`);
    await page.goto('https://personalportfoliozz.vercel.app/', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 2000));

    const html = await page.content();
    const hasNextError = html.includes('__next_error__') || html.includes('Application error');
    console.log(`Result: hasNextError=${hasNextError}, errorsCount=${errs.length}`);
    errs.forEach(e => console.log(' ', e));

    await browser.close();
  }
})();

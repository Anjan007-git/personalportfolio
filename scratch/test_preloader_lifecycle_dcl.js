const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const logs = [];

  page.on('console', msg => logs.push(`[CONSOLE ${msg.type()}]: ${msg.text()}`));
  page.on('pageerror', err => logs.push(`[PAGEERROR]: ${err.toString()}`));
  page.on('requestfailed', req => logs.push(`[REQ_FAIL]: ${req.url()} - ${req.failure()?.errorText}`));

  console.log('Navigating to http://localhost:3000 with domcontentloaded...');
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded', timeout: 15000 });

  for (let t = 0; t <= 5; t++) {
    const state = await page.evaluate(() => {
      const el = document.querySelector('.pre');
      if (!el) return { exists: false };
      const compStyle = window.getComputedStyle(el);
      return {
        exists: true,
        display: compStyle.display,
        visibility: compStyle.visibility,
        opacity: compStyle.opacity,
        pointerEvents: compStyle.pointerEvents,
        datasetFound: el.dataset.found !== undefined,
        datasetOpen: el.dataset.open !== undefined,
        text: el.innerText.replace(/\s+/g, ' ').trim()
      };
    });
    console.log(`Preloader state at t=${t}s:`, JSON.stringify(state));
    await new Promise(r => setTimeout(r, 1000));
  }

  console.log('\n--- Captured Logs ---');
  logs.forEach(l => console.log(l));

  await browser.close();
})();

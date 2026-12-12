const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const consoleLogs = [];
  page.on('console', msg => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => consoleLogs.push(`[PAGEERR] ${err.toString()}`));

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));

  const runAndCheck = await page.evaluate(async () => {
    let req;
    window.webpackChunk_N_E.push([
      ['run-and-check'],
      {},
      function(r) { req = r; }
    ]);
    req(70647);
    
    // Wait for the promises in 70647 to resolve
    await new Promise(r => setTimeout(r, 500));
    
    return {
      preloaderExists: !!document.querySelector('.pre')
    };
  });

  console.log('Run and check result:', JSON.stringify(runAndCheck, null, 2));

  for (let t = 1; t <= 5; t++) {
    await new Promise(r => setTimeout(r, 1000));
    const state = await page.evaluate(() => {
      const pre = document.querySelector('.pre');
      return {
        t,
        preExists: !!pre,
        found: pre?.dataset?.found !== undefined,
        open: pre?.dataset?.open !== undefined,
        word: pre?.querySelector('.pre-slot')?.innerText
      };
    });
    console.log(`t=${t}s:`, JSON.stringify(state));
  }

  await browser.close();
})();

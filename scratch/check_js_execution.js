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

  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

  const status = await page.evaluate(() => {
    return {
      scripts: Array.from(document.querySelectorAll('script')).map(s => s.src || 'inline: ' + s.innerText.slice(0, 50)),
      webpackChunk_N_E: typeof window.webpackChunk_N_E !== 'undefined',
      next: typeof window.next !== 'undefined',
      preElement: !!document.querySelector('.pre')
    };
  });
  console.log('Page JS status:', JSON.stringify(status, null, 2));

  await browser.close();
})();

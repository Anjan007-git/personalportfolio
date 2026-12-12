const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  console.log('Visiting http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 6000));

  const result = await page.evaluate(() => {
    const pre = document.querySelector('.pre');
    const hero = document.querySelector('.hero-section');
    const siteShell = document.querySelector('#site-shell');
    return {
      pre: pre ? {
        dataset: Object.assign({}, pre.dataset),
        className: pre.className,
        style: pre.getAttribute('style'),
        slotHTML: pre.querySelector('.pre-slot')?.innerHTML,
        countText: pre.querySelector('.pre-count')?.innerText
      } : null,
      heroExists: !!hero,
      siteShellExists: !!siteShell,
      reactRoot: !!document.querySelector('[data-reactroot], #__next, body > div')
    };
  });

  console.log('Result:', JSON.stringify(result, null, 2));
  await browser.close();
})();

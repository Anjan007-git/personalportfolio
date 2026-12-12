const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  page.on('pageerror', err => console.log('EVAL/PAGE ERR:', err));

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  const text = await page.evaluate(() => {
    try {
      const pre = document.querySelector('.pre');
      if (!pre) return 'no .pre element';
      const key = Object.keys(pre).find(k => k.startsWith('__reactFiber'));
      if (!key) return 'no __reactFiber key on .pre';
      let curr = pre[key];
      let steps = 0;
      let info = [];
      while (curr && steps < 30) {
        info.push(String(curr.elementType?.name || curr.type?.name || curr.tag));
        curr = curr.return;
        steps++;
      }
      return info.join(' -> ');
    } catch (e) {
      return 'Error: ' + e.message;
    }
  });

  console.log('Result text:', text);
  await browser.close();
})();

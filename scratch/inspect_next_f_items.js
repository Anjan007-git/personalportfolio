const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });

  const nextFItems = await page.evaluate(() => {
    return (window.__next_f || []).map((item, idx) => {
      const str = String(item[1] || '');
      return `${idx}: type=${item[0]} start=${str.slice(0, 30)}`;
    });
  });

  console.log(`Total __next_f items on DOMContentLoaded: ${nextFItems.length}`);
  nextFItems.forEach(it => {
    if (it.includes('8:') || it.includes('9:') || it.includes('14:')) {
      console.log('  ' + it);
    }
  });

  await browser.close();
})();

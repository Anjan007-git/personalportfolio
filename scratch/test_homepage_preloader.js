const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  
  const consoleMsgs = [];
  page.on('console', msg => consoleMsgs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => consoleMsgs.push(`[PAGEERR] ${err.toString()}`));

  console.log('Navigating to http://localhost:3000/ ...');
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });

  for (let sec of [1, 2, 4, 6, 7]) {
    await new Promise(r => setTimeout(r, (sec === 1 ? 1000 : (sec - [0, 1, 2, 4, 6][ [1, 2, 4, 6, 7].indexOf(sec) ]) * 1000)));
    const state = await page.evaluate(() => {
      const pre = document.querySelector('.pre');
      const heroLetter = document.querySelector('.hero-letter');
      const compLetter = heroLetter ? window.getComputedStyle(heroLetter) : null;
      return {
        preExists: !!pre,
        dataFound: pre?.hasAttribute('data-found'),
        dataOpen: pre?.hasAttribute('data-open'),
        ariaHidden: pre?.getAttribute('aria-hidden'),
        heroLetterPlayState: compLetter?.animationPlayState,
        bodyOverflow: window.getComputedStyle(document.body).overflow
      };
    });
    console.log(`At ${sec}s:`, JSON.stringify(state));
  }

  console.log('\nConsole/Page errors:');
  consoleMsgs.forEach(m => console.log(m));

  await browser.close();
})();

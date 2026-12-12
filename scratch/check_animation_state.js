const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  const result = await page.evaluate(() => {
    // Look for any component that has state or effects running
    const nav = document.querySelector('header');
    const heroMark = document.querySelector('#hero-mark');
    const desktop = document.querySelector('#desktop');
    
    // Check if hero mark letters are animated or static
    const firstLetter = document.querySelector('.hero-letter');
    const compStyle = firstLetter ? window.getComputedStyle(firstLetter) : null;

    return {
      navExists: !!nav,
      heroMarkExists: !!heroMark,
      desktopExists: !!desktop,
      letterTransform: compStyle ? compStyle.transform : null,
      letterOpacity: compStyle ? compStyle.opacity : null,
      letterAnimationState: compStyle ? compStyle.animationPlayState : null
    };
  });

  console.log('Result:', JSON.stringify(result, null, 2));
  await browser.close();
})();

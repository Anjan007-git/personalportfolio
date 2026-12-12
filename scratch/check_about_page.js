const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const consoleMsgs = [];
  page.on('console', msg => consoleMsgs.push({ type: msg.type(), text: msg.text() }));
  page.on('pageerror', err => consoleMsgs.push({ type: 'pageerror', text: err.message }));
  
  await page.goto('http://localhost:3000/about', { waitUntil: 'networkidle2' });
  const bodyText = await page.evaluate(() => document.body.innerText);
  console.log('Includes Something broke:', bodyText.includes('Something broke'));
  console.log('Includes That wasn\'t supposed to happen:', bodyText.includes("That wasn't supposed to happen"));
  console.log('Body snippet:\n', bodyText.substring(0, 500));
  console.log('\nConsole messages:');
  consoleMsgs.forEach(m => console.log(`[${m.type}] ${m.text}`));
  await browser.close();
})();

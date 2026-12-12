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

  console.log('Navigating to http://localhost:3000/work ...');
  await page.goto('http://localhost:3000/work', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 2000));

  console.log('Errors on /work:');
  consoleLogs.filter(l => l.includes('ERR') || l.includes('error')).forEach(l => console.log(l));

  await browser.close();
})();

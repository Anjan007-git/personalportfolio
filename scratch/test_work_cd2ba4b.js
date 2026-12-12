const puppeteer = require('puppeteer');
const cp = require('child_process');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setRequestInterception(true);
  
  const workHtml = cp.execSync('git show cd2ba4b:cloned_site/work.html').toString();
  const workRsc = cp.execSync('git show cd2ba4b:cloned_site/work.rsc').toString();

  page.on('request', req => {
    const url = req.url();
    if (url === 'http://localhost:3000/work' || url === 'http://localhost:3000/work/' || url.endsWith('/work.html')) {
      req.respond({
        status: 200,
        contentType: 'text/html; charset=utf-8',
        body: workHtml
      });
    } else if (url.includes('/work.rsc')) {
      req.respond({
        status: 200,
        contentType: 'text/x-component',
        body: workRsc
      });
    } else {
      req.continue();
    }
  });

  const logs = [];
  page.on('console', msg => logs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => logs.push(`[PAGEERR] ${err.toString()}`));

  await page.goto('http://localhost:3000/work', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));

  console.log('Total logs:', logs.length);
  const errors = logs.filter(l => l.includes('ERR') || l.includes('error') || l.includes('Error'));
  console.log('Errors:', errors);

  await browser.close();
})();

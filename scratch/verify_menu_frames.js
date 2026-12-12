const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const root = path.resolve('cloned_site');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.rsc': 'text/plain' };
const server = http.createServer((req, res) => {
  let u = req.url.split('?')[0];
  if (u === '/') u = '/index.html';
  let fp = path.join(root, u);
  if (!fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
    if (fs.existsSync(fp + '.html')) fp = fp + '.html';
    else if (fs.existsSync(path.join(fp, 'index.html'))) fp = path.join(fp, 'index.html');
  }
  if (!fs.existsSync(fp)) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': mime[path.extname(fp)] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
});

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

  await page.goto('http://127.0.0.1:' + port + '/about', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 3800));

  for (const delay of [15, 80, 160, 260]) {
    await page.evaluate(() => document.querySelector('#site-menu button[aria-controls="site-menu"]').click());
    await page.waitForSelector('#site-menu[role="dialog"]');
    await new Promise(r => setTimeout(r, 600));
    await page.evaluate(() => {
      const btns = [...document.querySelectorAll('#site-menu button')];
      (btns.find(b => /close/i.test(b.textContent || '')) || btns[0]).click();
    });
    await new Promise(r => setTimeout(r, delay));
    await page.screenshot({ path: `scratch/verify_d_${delay}ms.png` });
    await new Promise(r => setTimeout(r, 600));
  }

  // Test mobile repeated open/close
  await page.setViewport({ width: 375, height: 812 });
  await page.goto('http://127.0.0.1:' + port + '/', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 4000));
  for (const delay of [15, 80, 160]) {
    await page.evaluate(() => document.querySelector('#site-menu button[aria-controls="site-menu"]').click());
    await page.waitForSelector('#site-menu[role="dialog"]');
    await new Promise(r => setTimeout(r, 600));
    await page.evaluate(() => {
      const btns = [...document.querySelectorAll('#site-menu button')];
      (btns.find(b => /close/i.test(b.textContent || '')) || btns[0]).click();
    });
    await new Promise(r => setTimeout(r, delay));
    await page.screenshot({ path: `scratch/verify_m_${delay}ms.png` });
    await new Promise(r => setTimeout(r, 600));
  }

  // Check overflow & errors
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  console.log('Errors:', errors.length, errors);
  console.log('Mobile overflow:', overflow);

  await browser.close();
  server.close();
})();

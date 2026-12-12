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
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));
  for (const route of ['/', '/about', '/contact']) {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto('http://127.0.0.1:' + port + route, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, route === '/' ? 4000 : 1200));
    for (let i = 0; i < 3; i++) {
      await page.evaluate(() => document.querySelector('#site-menu button[aria-controls="site-menu"]').click());
      await page.waitForSelector('#site-menu[role="dialog"]');
      await new Promise(r => setTimeout(r, 350));
      await page.evaluate(() => {
        const btns = [...document.querySelectorAll('#site-menu button')];
        (btns.find(b => /close/i.test(b.textContent || '')) || btns[0]).click();
      });
      await page.waitForFunction(() => !document.querySelector('#site-menu[role="dialog"]'));
      await new Promise(r => setTimeout(r, 350));
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    console.log('Route', route, '3x open/close OK, overflow:', overflow);
  }
  console.log('Page errors:', pageErrors.length, pageErrors);
  await browser.close();
  server.close();
})();

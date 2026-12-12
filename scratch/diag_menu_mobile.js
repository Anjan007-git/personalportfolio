const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const root = path.resolve('cloned_site');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.rsc': 'text/plain',
};

const server = http.createServer((req, res) => {
  let u = req.url.split('?')[0];
  if (u === '/') u = '/index.html';
  let fp = path.join(root, u);
  if (!fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
    if (fs.existsSync(fp + '.html')) fp = fp + '.html';
    else if (fs.existsSync(path.join(fp, 'index.html'))) fp = path.join(fp, 'index.html');
  }
  if (!fs.existsSync(fp)) { res.writeHead(404); res.end('Not found'); return; }
  const ext = path.extname(fp);
  res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
});

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('http://127.0.0.1:' + port + '/about', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 4000));

  // Open menu
  await page.evaluate(() => {
    document.querySelector('#site-menu button[aria-controls="site-menu"]').click();
  });
  await page.waitForSelector('#site-menu[role="dialog"]');
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: 'scratch/diag_mobile_open.png' });

  const openInfo = await page.evaluate(() => {
    const el = document.getElementById('site-menu');
    const cs = getComputedStyle(el);
    return {
      rect: el.getBoundingClientRect(),
      inlineStyle: el.getAttribute('style'),
      computedBR: cs.borderRadius,
      computedTransform: cs.transform,
      overflow: cs.overflow
    };
  });
  console.log('OPEN:', JSON.stringify(openInfo));

  // Start rAF sampler before clicking close
  await page.evaluate(() => {
    window.__samples = [];
    const start = performance.now();
    function tick() {
      const el = document.getElementById('site-menu');
      const cs = el ? getComputedStyle(el) : null;
      window.__samples.push({
        t: Math.round(performance.now() - start),
        inlineBR: el ? el.style.borderRadius : null,
        inlineTransform: el ? el.style.transform : null,
        computedBR: cs ? cs.borderRadius : null,
        rect: el ? {
          x: Math.round(el.getBoundingClientRect().x),
          y: Math.round(el.getBoundingClientRect().y),
          w: Math.round(el.getBoundingClientRect().width),
          h: Math.round(el.getBoundingClientRect().height)
        } : null
      });
      if (performance.now() - start < 500) requestAnimationFrame(tick);
    }
    window.__startSampler = () => requestAnimationFrame(tick);
  });

  // Click Close button inside menu
  await page.evaluate(() => {
    window.__startSampler();
    const btns = [...document.querySelectorAll('#site-menu button')];
    const closeBtn = btns.find(b => /close/i.test(b.getAttribute('aria-label') || b.textContent || '')) || btns[0];
    closeBtn.click();
  });

  await new Promise(r => setTimeout(r, 40));
  await page.screenshot({ path: 'scratch/diag_mobile_close_40ms.png' });
  await new Promise(r => setTimeout(r, 80));
  await page.screenshot({ path: 'scratch/diag_mobile_close_120ms.png' });
  await new Promise(r => setTimeout(r, 120));
  await page.screenshot({ path: 'scratch/diag_mobile_close_240ms.png' });
  await new Promise(r => setTimeout(r, 350));

  const samples = await page.evaluate(() => window.__samples);
  console.log('CLOSE SAMPLES:');
  samples.slice(0, 15).forEach(s => console.log(JSON.stringify(s)));
  console.log('Errors:', errors);

  await browser.close();
  server.close();
})();

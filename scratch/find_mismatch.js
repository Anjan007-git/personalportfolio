const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setRequestInterception(true);
  page.on('request', async req => {
    if (req.url().includes('4bd1b696')) {
      let js = fs.readFileSync('cloned_site/_next/static/chunks/4bd1b696-100b9d70ed4e49c1.js', 'utf8');
      js = js.replace('||rD(n,!0)', '||(console.error("HYDRATION_TEXT_MISMATCH", JSON.stringify(e ? e.nodeValue : null), "VS", JSON.stringify(t)),rD(n,!0))');
      js = js.replace('n||rD(e,!0)', '(n||(console.error("HYDRATION_TAG_MISMATCH", e.type, e.key, e.stateNode ? (e.stateNode.outerHTML || e.stateNode.nodeName) : null, e.memoizedProps),rD(e,!0)))');
      req.respond({
        status: 200,
        contentType: 'application/javascript',
        body: js
      });
    } else {
      req.continue();
    }
  });

  page.on('console', msg => {
    console.log('[' + msg.type() + ']', msg.text());
  });
  page.on('pageerror', err => {
    console.log('[PAGEERR]', err.message);
  });

  await page.goto('http://localhost:3000/work', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 2000));
  await browser.close();
})();

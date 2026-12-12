module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setRequestInterception(true);

  const local4bd = fs.readFileSync('cloned_site/_next/static/chunks/4bd1b696-100b9d70ed4e49c1.js', 'utf8');
  const patched4bd = local4bd.replace(
    'n||rD(e,!0)',
    '(n||(console.log("HYDRATION_MISMATCH:", e.stateNode?.outerHTML?.slice(0,150), "DOM:", JSON.stringify(e.stateNode?.textContent), "REACT:", JSON.stringify(""+r.children)), rD(e,!0)))'
  );

  page.on('request', req => {
    if (req.url().includes('4bd1b696-100b9d70ed4e49c1.js')) {
      req.respond({ status: 200, contentType: 'application/javascript', body: patched4bd });
    } else {
      req.continue();
    }
  });

  page.on('console', msg => {
    if (msg.text().includes('HYDRATION_MISMATCH')) console.log(msg.text());
  });

  for (const slug of ['mediscan', 'quelvyn-ai', 'cloudfile-manager']) {
    console.log('--- Checking', slug, '---');
    await page.goto(`https://personalportfoliozz.vercel.app/work/${slug}`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1200));
  }

  await browser.close();
})();

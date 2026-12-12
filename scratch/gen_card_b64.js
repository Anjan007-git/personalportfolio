module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  const cardImagePath = path.resolve('cloned_site/_next/static/media/anjan-card.d1f0a3aa.png');
  const cardDataUri = 'data:image/png;base64,' + fs.readFileSync(cardImagePath).toString('base64');

  await page.setContent(`
    <html>
      <body>
        <canvas id="c" width="6" height="8"></canvas>
        <img id="img" src="${cardDataUri}" />
      </body>
    </html>
  `);

  await page.waitForSelector('#img');
  const cardB64 = await page.evaluate(() => {
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const img = document.getElementById('img');
    ctx.drawImage(img, 0, 0, 6, 8);
    return canvas.toDataURL('image/png');
  });

  fs.writeFileSync('scratch/card_clean_b64.txt', cardB64);
  console.log('Generated card clean b64:', cardB64);

  await browser.close();
})();

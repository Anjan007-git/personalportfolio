module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1500));

  const testDecode = await page.evaluate(async () => {
    const results = [];
    const imgs = Array.from(document.querySelectorAll('img'));
    for (const img of imgs) {
      let decoded = false;
      let error = null;
      try {
        await img.decode();
        decoded = true;
      } catch (e) {
        error = e.message;
      }
      results.push({
        src: img.src,
        naturalWidth: img.naturalWidth,
        loading: img.loading,
        decoded,
        error
      });
    }
    return results;
  });

  const failedDecode = testDecode.filter(r => !r.decoded);
  console.log('Total images:', testDecode.length);
  console.log('Successfully decoded:', testDecode.filter(r => r.decoded).length);
  console.log('Failed decode:', failedDecode.length);

  if (failedDecode.length > 0) {
    console.log('Failed samples (first 5):', failedDecode.slice(0, 5));
  }

  await browser.close();
})();

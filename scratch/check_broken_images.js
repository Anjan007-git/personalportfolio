module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));

  const initialImages = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('img')).map(img => ({
      src: img.src,
      currentSrc: img.currentSrc,
      loading: img.loading,
      complete: img.complete,
      naturalWidth: img.naturalWidth
    }));
  });

  console.log('--- Initial Images on Homepage ---');
  const brokenInitial = initialImages.filter(i => i.naturalWidth === 0);
  console.log('Total:', initialImages.length, 'NaturalWidth === 0:', brokenInitial.length);
  brokenInitial.slice(0, 10).forEach(i => console.log(' ', i.src, 'loading:', i.loading, 'complete:', i.complete));

  // Now scroll to bottom
  console.log('\n--- Scrolling to bottom... ---');
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += 400) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 80));
    }
  });
  await new Promise(r => setTimeout(r, 1500));

  const scrolledImages = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('img')).map(img => ({
      src: img.src,
      loading: img.loading,
      complete: img.complete,
      naturalWidth: img.naturalWidth
    }));
  });

  const brokenScrolled = scrolledImages.filter(i => i.naturalWidth === 0);
  console.log('After Scroll Total:', scrolledImages.length, 'NaturalWidth === 0:', brokenScrolled.length);
  brokenScrolled.forEach(i => console.log(' Broken after scroll:', i.src));

  await browser.close();
})();

const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  await page.evaluateOnNewDocument(() => {
    // Intercept ReadableStream controller close or error
    const origClose = ReadableStreamDefaultController.prototype.close;
    ReadableStreamDefaultController.prototype.close = function() {
      // check self.__next_f
      console.log('ReadableStreamDefaultController.close called! __next_f length:', window.__next_f?.length);
      return origClose.apply(this, arguments);
    };
  });

  page.on('console', msg => console.log('LOG:', msg.text()));

  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
  await browser.close();
})();

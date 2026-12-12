const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  // Expose a function to catch when console.error is called
  await page.exposeFunction('onConsoleErrorTrace', (msg, stack) => {
    console.log('TRACE ERROR:', msg);
    console.log('STACK:', stack);
  });

  await page.evaluateOnNewDocument(() => {
    const origError = console.error;
    console.error = function(...args) {
      origError.apply(console, args);
      const err = args[0];
      if (err instanceof Error) {
        window.onConsoleErrorTrace(err.message, err.stack);
      } else {
        window.onConsoleErrorTrace(String(err), new Error().stack);
      }
    };
  });

  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
  await browser.close();
})();

const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    
    // Catch hydration warning if any
    page.on('console', msg => {
        console.log(`[${msg.type()}]`, msg.text());
    });

    await page.goto('http://localhost:3000/work', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1000));

    await browser.close();
})();

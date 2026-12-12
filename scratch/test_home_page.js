const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const errors = [];
    page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', err => errors.push(err.toString()));

    const res = await page.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });
    console.log('Status:', res.status());
    const content = await page.content();
    console.log('Has Application error:', content.includes('Application error'));
    console.log('Has That wasn\'t supposed to happen:', content.includes("That wasn't supposed to happen"));
    console.log('Console errors:', errors);

    const cards = await page.$$eval('.deck-card a', els => els.map(el => el.getAttribute('aria-label')));
    console.log('Homepage deck cards:', cards);

    await browser.close();
})();

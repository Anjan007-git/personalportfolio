const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const errors = [];
    page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', err => errors.push(err.toString()));

    const res = await page.goto('http://localhost:3000/work', { waitUntil: 'networkidle2' });
    console.log('Status:', res.status());
    const content = await page.content();
    console.log('Has Application error:', content.includes('Application error'));
    console.log('Has That wasn\'t supposed to happen:', content.includes("That wasn't supposed to happen"));
    console.log('Console errors:', errors);

    const cards = await page.$$eval('li.group', els => els.map(el => el.innerText.split('\n')[0]));
    console.log('Work page project card titles:', cards);

    await browser.close();
})();

const fs = require('fs');
const html = fs.readFileSync('cloned_site/about.html', 'utf8');

const img1Start = html.indexOf('<img alt="Anjan Prajapati&#x27;s card');
const hrefIdx = html.indexOf('href=&#x27;', img1Start);
const hrefEnd = html.indexOf('&#x27;/%3E%3C/svg%3E', hrefIdx);
const href = html.slice(hrefIdx + 11, hrefEnd);
console.log('IMG 1 href length:', href.length);
console.log('IMG 1 href:', href);

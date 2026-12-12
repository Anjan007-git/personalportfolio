const fs = require('fs');
const html = fs.readFileSync('cloned_site/about.html', 'utf8');

const img1Start = html.indexOf('<img alt="Anjan Prajapati&#x27;s card');
console.log('img1Start:', img1Start);
const slice = html.slice(img1Start, img1Start + 1200);
console.log(slice);

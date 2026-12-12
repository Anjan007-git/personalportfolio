const fs = require('fs');
const html = fs.readFileSync('cloned_site/about.html', 'utf8');

const idx = html.indexOf('Off the screen');
console.log(html.slice(idx, idx + 800));

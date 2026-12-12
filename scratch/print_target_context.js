const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');

const target = html.slice(124657 - 100, 124657 + 300);
console.log(target);

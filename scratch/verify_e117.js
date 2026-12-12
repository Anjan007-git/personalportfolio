const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js', 'utf8');

const idx = content.indexOf('The connection to the page was unexpectedly closed');
console.log('Found E117 at', idx);
console.log(content.substring(idx - 300, idx + 400));

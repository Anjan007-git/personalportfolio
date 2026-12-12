const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js', 'utf8');

const idx = content.indexOf('enqueueModel');
console.log('enqueueModel index:', idx);
console.log(content.substring(idx - 100, idx + 150));

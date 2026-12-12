const fs = require('fs');

const chunk = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'utf8');

const idx = chunk.indexOf('new TextEncoder');
console.log('Context of new TextEncoder:');
console.log(chunk.slice(Math.max(0, idx - 200), idx + 800));

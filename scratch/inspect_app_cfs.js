const fs = require('fs');

const chunk = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'utf8');

const idx = chunk.indexOf('m=s.createFromReadableStream');
console.log('Context of createFromReadableStream in app runtime:');
console.log(chunk.slice(Math.max(0, idx - 100), idx + 800));

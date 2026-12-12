const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js', 'utf8');
const idx = content.indexOf('Application error');
console.log('Context around Application error:');
console.log(content.substring(Math.max(0, idx - 400), Math.min(content.length, idx + 400)));

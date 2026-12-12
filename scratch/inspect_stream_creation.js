const fs = require('fs');

const chunk = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'utf8');

console.log('Context before 164550:');
console.log(chunk.slice(164200, 164600));

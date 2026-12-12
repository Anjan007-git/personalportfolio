const fs = require('fs');

const chunk = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'utf8');

console.log('Context around 153829:');
console.log(chunk.slice(153700, 154100));

console.log('\nContext around 167709:');
console.log(chunk.slice(167600, 167800));

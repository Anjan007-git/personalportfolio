const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js', 'utf8');

console.log('--- AROUND 25347 ---');
console.log(content.substring(25200, 26000));

console.log('--- AROUND 109653 ---');
console.log(content.substring(109500, 110500));

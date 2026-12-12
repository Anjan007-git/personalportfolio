const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js', 'utf8');

const idx57150 = content.indexOf('57150:(e,t,r)=>{');
console.log('57150:');
console.log(content.substring(idx57150, idx57150 + 1000));

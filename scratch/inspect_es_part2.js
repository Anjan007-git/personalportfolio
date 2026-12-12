const fs = require('fs');

const chunk = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'utf8');

const esStart = chunk.indexOf('function es(e,t,r){');
console.log(chunk.slice(esStart + 1200, esStart + 2400));

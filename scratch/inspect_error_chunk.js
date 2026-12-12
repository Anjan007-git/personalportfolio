const fs = require('fs');

const errChunk = fs.readFileSync('cloned_site/_next/static/chunks/app/error-ca1d986e379c1fda.js', 'utf8');

console.log(errChunk);

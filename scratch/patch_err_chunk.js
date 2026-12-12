const fs = require('fs');

const errChunk = 'cloned_site/_next/static/chunks/app/error-ca1d986e379c1fda.js';
let content = fs.readFileSync(errChunk, 'utf8');

const target = 'console.error(t)';
const replacement = 'console.error("ACTUAL ERROR BOUNDARY ERROR:", t && t.message, t && t.stack)';

content = content.replace(target, replacement);
fs.writeFileSync(errChunk, content, 'utf8');
console.log('Patched error-ca1d986e379c1fda.js');

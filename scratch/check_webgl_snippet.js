const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/app/(site)/page-49b8b31183b97ce0.js', 'utf8');
console.log(content.substring(84200, 85500));

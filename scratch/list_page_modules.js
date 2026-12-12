const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/app/(site)/page-49b8b31183b97ce0.js', 'utf8');

const modules = [...content.matchAll(/([0-9]+):\s*\((e,t,n)=>/g)].map(m => m[1]);
console.log('Modules in page chunk:', modules);

const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');
const scripts = [...html.matchAll(/src=["']([^"']+)["']/g)].map(m => m[1]);
console.log('Scripts in index.html:');
scripts.forEach(s => console.log(' ', s));

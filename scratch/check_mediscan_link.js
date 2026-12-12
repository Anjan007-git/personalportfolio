const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');

const idx = html.indexOf('/work/mediscan');
console.log('Context around /work/mediscan:');
console.log(html.substring(Math.max(0, idx - 200), Math.min(html.length, idx + 400)));

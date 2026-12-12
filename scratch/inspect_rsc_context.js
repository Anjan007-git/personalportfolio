const fs = require('fs');
const rsc = fs.readFileSync('cloned_site/about.rsc', 'utf8');

const idx = rsc.indexOf('data:image/png;base64');
console.log('Context in about.rsc:');
console.log(rsc.slice(Math.max(0, idx - 200), idx + 300));

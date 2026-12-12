const fs = require('fs');
const h = fs.readFileSync('cloned_site/contact.html', 'utf8');
const i = h.indexOf('id="contact"');
console.log('INDEX', i);
console.log(h.slice(Math.max(0, i - 300), i + 4000));

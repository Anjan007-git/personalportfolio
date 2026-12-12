const fs = require('fs');
const content = fs.readFileSync('cloned_site/index.html', 'utf8');
console.log(content.slice(156490, 156550));
console.log(JSON.stringify(content.slice(156490, 156550)));

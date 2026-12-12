const fs = require('fs');

const workHtml = fs.readFileSync('cloned_site/work.html', 'utf8');

// Find all script tags in work.html
const scripts = workHtml.match(/src="[^"]+"/g);
console.log('Scripts in work.html:');
if (scripts) {
  scripts.forEach(s => console.log(s));
}

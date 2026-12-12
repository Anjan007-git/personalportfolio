const fs = require('fs');
const html = fs.readFileSync('cloned_site/about.html', 'utf8');

const lastIdx = html.lastIndexOf('anjan-card.d1f0a3aa.png');
console.log('lastIdx:', lastIdx);
const slice = html.slice(lastIdx - 500, lastIdx + 200);
console.log(slice);
const hrefMatch = slice.match(/href=&#x27;([^&#]+)&#x27;/);
if (hrefMatch) {
  console.log('Found href:', hrefMatch[1]);
}

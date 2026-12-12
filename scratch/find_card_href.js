const fs = require('fs');
const html = fs.readFileSync('cloned_site/about.html', 'utf8');

const idx = html.indexOf('anjan-card.d1f0a3aa.png');
if (idx !== -1) {
  const slice = html.slice(idx - 600, idx + 200);
  const hrefMatch = slice.match(/href=&#x27;([^&#]+)&#x27;/);
  if (hrefMatch) {
    console.log('Card href in HTML:', hrefMatch[1]);
  } else {
    console.log('No href match found. Slice:', slice);
  }
}

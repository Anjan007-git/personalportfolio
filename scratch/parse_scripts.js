const fs = require('fs');

const html = fs.readFileSync('cloned_site/index.html', 'utf8');

console.log('--- Scripts in index.html ---');
const scripts = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/gi) || [];
scripts.forEach((s, i) => {
  const src = s.match(/src="([^"]+)"/);
  if (src) {
    console.log(`${i}: External -> ${src[1]}`);
  } else {
    console.log(`${i}: Inline -> ${s.slice(0, 80).replace(/\n/g, ' ')}...`);
  }
});

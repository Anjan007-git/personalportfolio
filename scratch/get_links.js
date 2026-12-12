const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');
const links = [...html.matchAll(/<a\s+[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gs)].map(m => ({
  href: m[1],
  text: m[2].replace(/<[^>]+>/g, '').trim()
}));
console.log('Total links:', links.length);
links.forEach(l => console.log(' ', l.href, '->', JSON.stringify(l.text)));

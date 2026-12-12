const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');

const ulStart = html.indexOf('<li class="tool-tile');
const ulEnd = html.indexOf('</ul>', ulStart);
const sub = html.slice(ulStart, ulEnd);
const lis = [...sub.matchAll(/<li class="tool-tile[^>]*>.*?<\/li>/g)].map(m => m[0]);
console.log('SSR li count:', lis.length);
const keep = ['Python', 'Docker', 'Firebase', 'GitHub', 'FastAPI', 'React', 'JavaScript', 'Node.js'];
for (const k of keep) {
  const found = lis.find(li => li.includes(`data-name="${k}"`));
  console.log(k, found ? 'FOUND' : 'MISSING');
}

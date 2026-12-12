const fs = require('fs');

const htmlPath = 'cloned_site/index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

const ulStart = html.indexOf('<li class="tool-tile');
const ulEnd = html.indexOf('</ul>', ulStart);
if (ulStart < 0 || ulEnd < 0) throw new Error('Marquee <ul> not found');

const sub = html.slice(ulStart, ulEnd);
const lis = [...sub.matchAll(/<li class="tool-tile[^>]*>.*?<\/li>/g)].map(m => m[0]);

const keep = ['Python', 'Docker', 'Firebase', 'GitHub', 'FastAPI', 'React', 'JavaScript', 'Node.js'];

// First half (not aria-hidden) and second half (aria-hidden="true")
const firstHalf = lis.slice(0, 27);
const secondHalf = lis.slice(27, 54);

const filteredFirst = keep.map((name, idx) => {
  const li = firstHalf.find(item => item.includes(`data-name="${name}"`));
  if (!li) throw new Error(`Missing firstHalf item: ${name}`);
  return li.replace(/--i:\d+/, `--i:${idx}`);
});

const filteredSecond = keep.map((name, idx) => {
  const li = secondHalf.find(item => item.includes(`data-name="${name}"`));
  if (!li) throw new Error(`Missing secondHalf item: ${name}`);
  return li.replace(/--i:\d+/, `--i:${idx}`);
});

const newUlInner = [...filteredFirst, ...filteredSecond].join('');
html = html.slice(0, ulStart) + newUlInner + html.slice(ulEnd);
fs.writeFileSync(htmlPath, html, 'utf8');
console.log('Updated SSR marquee in index.html to', keep.length, 'unique verified technologies (16 tiles total)');

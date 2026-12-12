const fs = require('fs');

let h = fs.readFileSync('cloned_site/index.html', 'utf8');
const s = h.indexOf('<section id="work"');
const e = h.indexOf('</section>', s);
let sec = h.slice(s, e);

const pairs = [
  ['AI-Powered Health Application', 'AI &amp; Healthcare Applications Engineer'],
  ['AI-Powered Outreach &amp; CRM Platform', 'Full Stack &amp; Automation Engineer'],
  ['Agentic AI Platform', 'Agentic Systems Engineer'],
  ['Cloud-Based File Management Platform', 'Cloud &amp; Full Stack Engineer']
];

for (const [a, b] of pairs) {
  if (!sec.includes(a)) throw new Error('Missing: ' + a);
  sec = sec.split(a).join(b);
}

h = h.slice(0, s) + sec + h.slice(e);
fs.writeFileSync('cloned_site/index.html', h, 'utf8');
console.log('Fixed 4 Selected Work subtitle spans in index.html');

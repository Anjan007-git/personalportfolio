const fs = require('fs');
const path = require('path');

const files = [
  'index.html',
  'work.html',
  'about.html',
  'contact.html',
  'work/mediscan.html',
  'work/outreach-os.html',
  'work/quelvyn-ai.html',
  'work/cloudfile-manager.html'
];

for (const f of files) {
  const html = fs.readFileSync(path.join('cloned_site', f), 'utf8');
  const m = [...new Set(html.match(/\/_next\/static\/(?:chunks|css)\/[^"'\\]+\.(?:js|css)/g) || [])];
  const missing = m.filter(p => !fs.existsSync(path.join('cloned_site', decodeURIComponent(p))));
  if (missing.length) {
    console.log(f, 'MISSING:', missing);
  } else {
    console.log(f, 'OK (' + m.length + ' assets)');
  }
}

const fs = require('fs');

const chunks = [
  'cloned_site/_next/static/chunks/app/(site)/page-49b8b31183b97ce0.js',
  'cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7333.js',
  'cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js'
];

for (const f of chunks) {
  const content = fs.readFileSync(f, 'utf8');
  console.log('=== File:', f, '===');
  const terms = ['getContext', 'AudioContext', 'localStorage', 'sessionStorage', 'navigator.', 'indexedDB', 'WebGL', 'WebGL2'];
  for (const t of terms) {
    let count = 0;
    let idx = 0;
    while ((idx = content.indexOf(t, idx)) !== -1) {
      count++;
      idx += t.length;
    }
    if (count > 0) console.log(`  ${t}: ${count} occurrences`);
  }
}

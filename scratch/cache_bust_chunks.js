const fs = require('fs');
const path = require('path');

const copies = [
  ['cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js', '0046eeb68b7d2d4d', '0046eeb68b7d2d4e'],
  ['cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js', 'cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7333.js', '114056d30e0e7332', '114056d30e0e7333'],
  ['cloned_site/_next/static/chunks/app/(site)/about/page-5c3eb29d251a205e.js', 'cloned_site/_next/static/chunks/app/(site)/about/page-5c3eb29d251a205f.js', '5c3eb29d251a205e', '5c3eb29d251a205f']
];

for (const [src, dst] of copies) {
  fs.copyFileSync(src, dst);
  console.log('Copied', src, '->', dst);
}

function updateRefs(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) {
      updateRefs(p);
    } else if (/\.(html|rsc)$/i.test(f)) {
      let s = fs.readFileSync(p, 'utf8');
      let changed = false;
      for (const [, , oldHash, newHash] of copies) {
        if (s.includes(oldHash)) {
          s = s.replaceAll(oldHash, newHash);
          changed = true;
        }
      }
      if (changed) {
        fs.writeFileSync(p, s, 'utf8');
        console.log('Updated chunk refs in:', p);
      }
    }
  }
}

updateRefs('cloned_site');

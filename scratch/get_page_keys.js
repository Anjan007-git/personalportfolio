const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/app/(site)/page-49b8b31183b97ce0.js', 'utf8');
const match = content.match(/push\(\[\[[^\]]+\],\{([\s\S]*)\}\]\)/);
if (match) {
  const keys = [...match[1].matchAll(/([0-9]+):\s*\(/g)].map(m => m[1]);
  console.log('Keys:', keys);
}

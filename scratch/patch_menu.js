const fs = require('fs');
const files = [
  'cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js',
  'cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7333.js'
];
const target = 'id:"site-menu",style:{borderRadius:v?28:16},';
const repl = 'id:"site-menu",initial:!1,animate:{borderRadius:v?28:16},transition:{borderRadius:v?{duration:0}:{type:"spring",stiffness:260,damping:32,mass:.9}},';

for (const f of files) {
  const txt = fs.readFileSync(f, 'utf8');
  const parts = txt.split(target);
  if (parts.length !== 2) throw new Error('Expected 1 match in ' + f + ', got ' + (parts.length - 1));
  fs.writeFileSync(f, parts.join(repl));
  console.log('Updated:', f);
}

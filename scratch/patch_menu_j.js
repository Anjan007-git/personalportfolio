const fs = require('fs');
const files = [
  'cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js',
  'cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7333.js'
];
const target = 'className:"relative flex h-full flex-col px-5 pb-6 pt-4 sm:px-10 sm:pb-8 sm:pt-6"';
const repl = 'className:"absolute inset-0 flex h-full flex-col px-5 pb-6 pt-4 sm:px-10 sm:pb-8 sm:pt-6"';

for (const f of files) {
  const txt = fs.readFileSync(f, 'utf8');
  const parts = txt.split(target);
  if (parts.length !== 2) throw new Error('Expected 1 match in ' + f + ', got ' + (parts.length - 1));
  fs.writeFileSync(f, parts.join(repl));
  console.log('Updated j className in:', f);
}

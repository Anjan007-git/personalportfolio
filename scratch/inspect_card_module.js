const fs = require('fs');

function inspectAround(file, idx) {
  const content = fs.readFileSync(file, 'utf8');
  console.log('===', file, '===');
  console.log(content.slice(Math.max(0, idx - 150), idx + 250));
}

inspectAround('cloned_site/_next/static/chunks/app/(site)/about/page-5c3eb29d251a205e.js', 6434);
inspectAround('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js', 19285);

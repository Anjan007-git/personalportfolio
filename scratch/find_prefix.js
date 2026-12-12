const fs = require('fs');

function inspectPrefix(file) {
  const content = fs.readFileSync(file, 'utf8');
  let idx = 0;
  console.log('===', file, '===');
  while ((idx = content.indexOf('iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIC', idx)) !== -1) {
    console.log('Found at', idx, ':', content.slice(idx, idx + 80));
    idx += 30;
  }
}

inspectPrefix('cloned_site/about.html');
inspectPrefix('cloned_site/_next/static/chunks/app/(site)/about/page-5c3eb29d251a205e.js');
inspectPrefix('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js');

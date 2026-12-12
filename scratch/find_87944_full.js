const fs = require('fs');

function findModule(file) {
  const content = fs.readFileSync(file, 'utf8');
  const start = content.indexOf('87944:');
  if (start === -1) return console.log('not found in', file);
  // find the end: usually ends with `}}` or `}}),`
  const end = content.indexOf('}}', start) + 2;
  console.log('===', file, '===');
  console.log('Length:', end - start);
  console.log(content.slice(start, end));
}

findModule('cloned_site/_next/static/chunks/app/(site)/about/page-5c3eb29d251a205e.js');
findModule('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js');

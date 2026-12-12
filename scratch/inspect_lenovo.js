const fs = require('fs');

function inspectLenovo(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  let idx = 0;
  console.log('=== Lenovo in', filePath, '===');
  while ((idx = content.indexOf('Lenovo', idx)) !== -1) {
    console.log(content.slice(Math.max(0, idx - 100), idx + 250));
    idx += 6;
  }
}

inspectLenovo('cloned_site/about.html');
inspectLenovo('cloned_site/about.rsc');
inspectLenovo('cloned_site/index.html');

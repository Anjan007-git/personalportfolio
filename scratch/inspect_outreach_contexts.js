const fs = require('fs');

function inspectOutreach(f) {
  const content = fs.readFileSync(f, 'utf8');
  let idx = 0;
  console.log('===', f, '===');
  while ((idx = content.indexOf('Outreach OS', idx)) !== -1) {
    console.log(content.slice(Math.max(0, idx - 40), idx + 80));
    idx += 11;
  }
}

inspectOutreach('cloned_site/index.html');
inspectOutreach('cloned_site/work.html');
inspectOutreach('cloned_site/about.html');

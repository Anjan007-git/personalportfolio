const fs = require('fs');

const rsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');
const lines = rsc.split('\n');

lines.forEach((l, i) => {
  if (l.includes(':T')) {
    console.log(`Line ${i}: length=${l.length}`);
    console.log('Prefix:', l.slice(0, 30));
    console.log('Suffix:', l.slice(-40));
  }
});

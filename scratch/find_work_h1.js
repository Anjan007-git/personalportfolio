const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

let idx = workRsc.indexOf('text-h1');
console.log('text-h1 in work.rsc:', idx);
if (idx !== -1) {
  console.log(workRsc.slice(Math.max(0, idx - 100), idx + 200));
} else {
  let idxWork = workRsc.indexOf('(10)');
  console.log('(10) in work.rsc:', idxWork);
  let idxWorkNum = workRsc.indexOf('\"10\"');
  console.log('\"10\" in work.rsc:', idxWorkNum);
}

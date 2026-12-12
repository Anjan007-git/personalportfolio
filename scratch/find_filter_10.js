const fs = require('fs');

const workHtml = fs.readFileSync('cloned_site/work.html', 'utf8');

let idx = workHtml.indexOf('text-white/60">10<');
console.log('in work.html:', idx);
if (idx !== -1) {
  console.log(workHtml.slice(Math.max(0, idx - 100), idx + 200));
}

let idx2 = workHtml.indexOf('text-white/60\\">10<');
console.log('in embedded rsc of work.html:', idx2);
if (idx2 !== -1) {
  console.log(workHtml.slice(Math.max(0, idx2 - 100), idx2 + 200));
}

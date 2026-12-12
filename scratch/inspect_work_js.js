const fs = require('fs');

const workPageJs = fs.readFileSync('cloned_site/_next/static/chunks/app/(site)/work/page-681802aca63f1a1c.js', 'utf8');

console.log('workPageJs length:', workPageJs.length);
// Check if "10" is hardcoded or if it counts projects
console.log('Contains "All":', workPageJs.includes('All'));
let idx = 0;
while ((idx = workPageJs.indexOf('All', idx)) !== -1) {
  console.log(workPageJs.slice(Math.max(0, idx - 50), idx + 100));
  idx += 3;
}

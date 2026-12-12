const { execSync } = require('child_process');
const fs = require('fs');

const hr = execSync('git show backup/head-15fd1f7:cloned_site/index.rsc', { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
const hh = execSync('git show backup/head-15fd1f7:cloned_site/index.html', { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
const cr = fs.readFileSync('cloned_site/index.rsc', 'utf8');
const ch = fs.readFileSync('cloned_site/index.html', 'utf8');

console.log('--- Current RSC line containing rapid-crisis-response ---');
for (const line of cr.split(/\r?\n/)) {
  if (line.includes('rapid-crisis-response')) {
    console.log(line.slice(0, 180));
  }
}

console.log('--- Head RSC line containing mediscan ---');
for (const line of hr.split(/\r?\n/)) {
  if (line.includes('mediscan')) {
    console.log(line.slice(0, 180));
  }
}

console.log('--- Current SSR <section id="work"> ---');
const cwStart = ch.indexOf('<section id="work"');
const cwEnd = ch.indexOf('</section>', cwStart) + '</section>'.length;
console.log('current SSR work len:', cwEnd - cwStart);

console.log('--- Head SSR <section id="work"> ---');
const hwStart = hh.indexOf('<section id="work"');
const hwEnd = hh.indexOf('</section>', hwStart) + '</section>'.length;
console.log('head SSR work len:', hwEnd - hwStart);

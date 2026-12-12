const { execSync } = require('child_process');
const fs = require('fs');

const ch = fs.readFileSync('cloned_site/index.html', 'utf8');
const s = ch.indexOf('<section id="work"');
const e = ch.indexOf('</section>', s);
const sec = ch.slice(s, e);

const i2e = ch.indexOf('self.__next_f.push([1,"2e:');
const e2e = ch.indexOf('</script>', i2e);
const p = [];
new Function('self', ch.slice(i2e, e2e))({ __next_f: p });
const d2e = JSON.parse(p[0][1].slice(3));

console.log('2e projects count:', d2e[3].projects.length, 'total:', d2e[3].total);
console.log('SSR work first 350 chars:', sec.slice(0, 350));
console.log('SSR work has 04:', sec.includes('04'), 'has 10:', sec.includes('(10)'));

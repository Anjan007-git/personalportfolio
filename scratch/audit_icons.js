const fs = require('fs');

const js = fs.readFileSync('cloned_site/_next/static/chunks/app/(site)/page-a70c53c5b2724510.js', 'utf8');
const start = js.indexOf('AI/ML');
const end = js.indexOf('function h(e)');
const sub = js.slice(Math.max(0, start - 60), end);

const cats = [...sub.matchAll(/name:"([^"]+)",blurb:"[^"]+",x:\d+,y:\d+,skills:\[([^\]]+)\]/g)];
for (const c of cats) {
  const skills = [...c[2].matchAll(/\{name:"([^"]+)"(?:,icon:"([^"]+)")?\}/g)].map(m => ({
    name: m[1],
    icon: m[2] || null
  }));
  console.log(`\n=== ${c[1]} (${skills.length}) ===`);
  for (const s of skills) {
    const svg = s.icon ? fs.existsSync(`cloned_site/icons/${s.icon}.svg`) : false;
    const appPng = s.icon ? fs.existsSync(`cloned_site/icons/app-${s.icon}.png`) : false;
    const avif = s.icon ? fs.existsSync(`cloned_site/icons/${s.icon}.avif`) : false;
    console.log(`${s.name} | ${s.icon || '-'} | svg:${svg} | app-png:${appPng} | avif:${avif}`);
  }
}

const fs = require('fs');
const path = require('path');

// 1. Restore page-a70c53c5b2724510.js (unused by index.html)
fs.copyFileSync(
  'scratch/macbook_backup/page-a70c53c5b2724510.js',
  'cloned_site/_next/static/chunks/app/(site)/page-a70c53c5b2724510.js'
);

// 2. Back up and update page-49b8b31183b97ce0.js (the actual chunk loaded by index.html)
const chunkPath = 'cloned_site/_next/static/chunks/app/(site)/page-49b8b31183b97ce0.js';
if (!fs.existsSync('scratch/macbook_backup/page-49b8b31183b97ce0.js')) {
  fs.copyFileSync(chunkPath, 'scratch/macbook_backup/page-49b8b31183b97ce0.js');
}
let js = fs.readFileSync('scratch/macbook_backup/page-49b8b31183b97ce0.js', 'utf8');

const oldArrStart = js.indexOf('[{id:"ai-ml"');
const espIdx = js.indexOf('ESP32"}', oldArrStart);
const oldArrEnd = js.indexOf('];function', espIdx) + 1;
if (oldArrStart < 0 || espIdx < 0 || oldArrEnd <= 0) {
  throw new Error('Could not locate skills array [{id:"ai-ml"...] in page-49b8b31183b97ce0.js');
}

const newSkillsArr =
  '[' +
  '{id:"core",name:"Mandatory / Core",blurb:"Core languages and container foundations.",x:14,y:13,skills:[{name:"Python",icon:"app-python.png"},{name:"SQL"},{name:"Docker",icon:"app-docker.png"}]},' +
  '{id:"ai-data",name:"AI & Data Engineering",blurb:"LLM integrations in personal projects.",x:11,y:36,skills:[{name:"LLM APIs"}]},' +
  '{id:"cloud-devops",name:"Cloud & DevOps",blurb:"Cloud storage and source hosting.",x:89,y:36,skills:[{name:"Firebase",icon:"app-firebase.png"},{name:"GitHub",icon:"github.svg"}]},' +
  '{id:"app-dev",name:"Application Development",blurb:"Backend APIs and web interfaces.",x:11,y:58,skills:[{name:"FastAPI",icon:"app-fastapi.png"},{name:"REST APIs"},{name:"React",icon:"app-react.png"},{name:"JavaScript",icon:"javascript.svg"},{name:"Node.js",icon:"app-nodejs.png"}]}' +
  ']';

js = js.slice(0, oldArrStart) + newSkillsArr + js.slice(oldArrEnd);

const oldIconExpr = 'src:"/icons/".concat(t.icon,".svg")';
const newIconExpr = 'src:t.icon.includes(".")?"/icons/".concat(t.icon):"/icons/".concat(t.icon,".svg")';
if (!js.includes(oldIconExpr)) {
  throw new Error('Could not locate icon src expression in page-49b8b31183b97ce0.js');
}
js = js.replace(oldIconExpr, newIconExpr);

fs.writeFileSync(chunkPath, js, 'utf8');
console.log('Updated', chunkPath);

// 3. Update SSR .dt-cell list in cloned_site/index.html to match the 4 categories + Experience (no Highlights)
let html = fs.readFileSync('cloned_site/index.html', 'utf8');
const listStart = html.indexOf('<li class="dt-cell"');
const listEnd = html.indexOf('</ul>', listStart);
if (listStart < 0 || listEnd < 0) {
  throw new Error('Could not locate dt-cell list in index.html');
}

const sub = html.slice(listStart, listEnd);
const items = [...sub.matchAll(/<li class="dt-cell"[^>]*>.*?<\/li>/g)].map(m => m[0]);
console.log('Found SSR dt-cell items:', items.length);

// items[0] is folder template (AI / ML), items[items.length - 2] is Experience, items[items.length - 1] is Highlights
const folderTemplate = items[0];
const expItem = items.find(it => it.includes('>Experience<'));
if (!folderTemplate || !expItem) {
  throw new Error('Could not find folderTemplate or Experience item');
}

const newCategories = [
  { name: 'Mandatory / Core', left: '14%', top: '13%' },
  { name: 'AI & Data Engineering', left: '11%', top: '36%' },
  { name: 'Cloud & DevOps', left: '89%', top: '36%' },
  { name: 'Application Development', left: '11%', top: '58%' }
];

const newFolderItems = newCategories.map(cat =>
  folderTemplate
    .replace(/style="[^"]*"/, `style="left:${cat.left};top:${cat.top}"`)
    .replace(/<span class="dt-label">[^<]+<\/span>/, `<span class="dt-label">${cat.name}</span>`)
);

const replacementList = [...newFolderItems, expItem].join('');
html = html.slice(0, listStart) + replacementList + html.slice(listEnd);
fs.writeFileSync('cloned_site/index.html', html, 'utf8');
console.log('Updated SSR dt-cell list in cloned_site/index.html');

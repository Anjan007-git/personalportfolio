const fs = require('fs');
const path = require('path');

// 1. Create backups
fs.mkdirSync('scratch/macbook_backup', { recursive: true });
const targets = [
  'cloned_site/_next/static/chunks/app/(site)/page-a70c53c5b2724510.js',
  'cloned_site/index.html',
  'cloned_site/index.rsc'
];
for (const t of targets) {
  fs.copyFileSync(t, path.join('scratch/macbook_backup', path.basename(t)));
}
console.log('Backups created in scratch/macbook_backup/');

// 2. Update page-a70c53c5b2724510.js
const chunkPath = 'cloned_site/_next/static/chunks/app/(site)/page-a70c53c5b2724510.js';
let js = fs.readFileSync(chunkPath, 'utf8');

const oldArrStart = js.indexOf('u=[{id:"ai-ml"');
const oldArrEnd = js.indexOf('];function h(e)');
if (oldArrStart < 0 || oldArrEnd < 0) {
  throw new Error('Could not locate skills array u=[...] in page chunk');
}

const newSkillsArr =
  'u=[' +
  '{id:"core",name:"Mandatory / Core",blurb:"Core languages and container foundations.",x:14,y:13,skills:[{name:"Python",icon:"app-python.png"},{name:"SQL"},{name:"Docker",icon:"app-docker.png"}]},' +
  '{id:"ai-data",name:"AI & Data Engineering",blurb:"LLM integrations in personal projects.",x:11,y:36,skills:[{name:"LLM APIs"}]},' +
  '{id:"cloud-devops",name:"Cloud & DevOps",blurb:"Cloud storage and source hosting.",x:89,y:36,skills:[{name:"Firebase",icon:"app-firebase.png"},{name:"GitHub",icon:"github.svg"}]},' +
  '{id:"app-dev",name:"Application Development",blurb:"Backend APIs and web interfaces.",x:11,y:58,skills:[{name:"FastAPI",icon:"app-fastapi.png"},{name:"REST APIs"},{name:"React",icon:"app-react.png"},{name:"JavaScript",icon:"javascript.svg"},{name:"Node.js",icon:"app-nodejs.png"}]}';

js = js.slice(0, oldArrStart) + newSkillsArr + js.slice(oldArrEnd);

const oldIconExpr = 'src:"/icons/".concat(t.icon,".svg")';
const newIconExpr = 'src:t.icon.includes(".")?"/icons/".concat(t.icon):"/icons/".concat(t.icon,".svg")';
if (!js.includes(oldIconExpr)) {
  throw new Error('Could not locate icon src expression in page chunk');
}
js = js.replace(oldIconExpr, newIconExpr);

fs.writeFileSync(chunkPath, js, 'utf8');
console.log('Updated', chunkPath);

// 3. Update index.html and index.rsc (2c: payload)
const newPayloadObj = {
  experience: [
    {
      id: 1,
      role: 'Independent Project Development',
      organisation: 'Personal Projects',
      url: null,
      startDate: null,
      endDate: null,
      datesLabel: '',
      summary: 'Personal full-stack and AI projects including MediScan, Outreach OS, Quelvyn AI, and CloudFileManager.',
      sortOrder: 10,
      published: true
    }
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com/Anjan007-git' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/anjan-prajapati' },
    { label: 'X', url: 'https://x.com/anjan_prajapati' },
    { label: 'LeetCode', url: 'https://leetcode.com/u/Anjan007' }
  ],
  email: 'anjanp93722@gmail.com',
  stats: [],
  about: {
    location: 'Mumbai, India',
    availability: 'Turning Ideas Into Impact',
    education: [
      {
        title: 'B.Voc in Big Data and Cloud Computing',
        detail: '',
        dates: ''
      }
    ]
  }
};

// Update index.html (escaped JSON inside self.__next_f.push([1,"2c:[...]"]))
let html = fs.readFileSync('cloned_site/index.html', 'utf8');
const htmlMarker = '2c:[\\"$\\",\\"$L36\\",null,';
const htmlStart = html.indexOf(htmlMarker);
if (htmlStart < 0) throw new Error('Could not find 2c: marker in index.html');
const htmlEnd = html.indexOf(']\\n"])</script>', htmlStart);
if (htmlEnd < 0) throw new Error('Could not find end of 2c: in index.html');
const escapedJson = JSON.stringify(newPayloadObj).replace(/"/g, '\\"');
html = html.slice(0, htmlStart + htmlMarker.length) + escapedJson + html.slice(htmlEnd);
fs.writeFileSync('cloned_site/index.html', html, 'utf8');
console.log('Updated cloned_site/index.html');

// Update index.rsc (raw JSON)
let rsc = fs.readFileSync('cloned_site/index.rsc', 'utf8');
const rscMarker = '2c:["$","$L36",null,';
const rscStart = rsc.indexOf(rscMarker);
if (rscStart < 0) throw new Error('Could not find 2c: marker in index.rsc');
const rscEnd = rsc.indexOf('2d:', rscStart);
if (rscEnd < 0) throw new Error('Could not find 2d: after 2c: in index.rsc');
const lineEnd = rsc.lastIndexOf(']', rscEnd);
rsc = rsc.slice(0, rscStart + rscMarker.length) + JSON.stringify(newPayloadObj) + rsc.slice(lineEnd);
fs.writeFileSync('cloned_site/index.rsc', rsc, 'utf8');
console.log('Updated cloned_site/index.rsc');

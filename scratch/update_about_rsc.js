const fs = require('fs');

let rsc = fs.readFileSync('cloned_site/about.rsc', 'utf8');

const oldRscBlur = '"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAMAAADtGH4KAAAAJFBMVEUMCw4DAwYDBxwDDDUBFV0AGXMBJpxFQ0MAHoY7RWotMEVSUVT2+qgpAAAACXBIWXMAAAsSAAALEgHS3X78AAAAK0lEQVQImSXFxxEAIAwEsT0nUv/9Mhh9hGQeSTcRsijE2FHAWfkCT9T/7AIPqwB80miSzwAAAABJRU5ErkJggg=="';
const newRscBlur = '"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIBAMAAAAo6JMLAAAAGFBMVEX///////z+/v7y7+7DopOkeGRTRkMYExI2WEtJAAAAKUlEQVR42mNQYmBi5jd5z/zZRYSJ4T0DswLXC6ZHDP8Yw94bMClcZAIAfacI+8aS5MUAAAAASUVORK5CYII="';

const oldTb = '["(TB® — ","04",")"]';
const newTb = '["(AP® — ","04",")"]';

const oldGpa = '["9.04",["$","span",null,{"className":"ml-2 text-[0.32em] font-normal text-muted [--tracking:0]"';
const newGpa = '["7.70",["$","span",null,{"className":"ml-2 text-[0.32em] font-normal text-muted [--tracking:0]"';

const oldHobbies = '["$","li","Electric guitar (open to band offers)",{"className":"rounded-pill bg-white/90 px-3 py-1.5 text-[0.8125rem] font-medium leading-tight text-ink backdrop-blur","children":"Electric guitar (open to band offers)"}],["$","li","Astrophotography",{"className":"rounded-pill bg-white/90 px-3 py-1.5 text-[0.8125rem] font-medium leading-tight text-ink backdrop-blur","children":"Astrophotography"}]';
const newHobbies = '["$","li","Open source AI & developer tools",{"className":"rounded-pill bg-white/90 px-3 py-1.5 text-[0.8125rem] font-medium leading-tight text-ink backdrop-blur","children":"Open source AI & developer tools"}],["$","li","Autonomous systems & robotics",{"className":"rounded-pill bg-white/90 px-3 py-1.5 text-[0.8125rem] font-medium leading-tight text-ink backdrop-blur","children":"Autonomous systems & robotics"}]';

console.log('oldRscBlur in rsc?', rsc.includes(oldRscBlur));
console.log('oldTb in rsc?', rsc.includes(oldTb));
console.log('oldGpa in rsc?', rsc.includes(oldGpa));
console.log('oldHobbies in rsc?', rsc.includes(oldHobbies));

if (rsc.includes(oldRscBlur) && rsc.includes(oldTb) && rsc.includes(oldGpa) && rsc.includes(oldHobbies)) {
  rsc = rsc.replace(oldRscBlur, newRscBlur);
  rsc = rsc.replace(oldTb, newTb);
  rsc = rsc.replace(oldGpa, newGpa);
  rsc = rsc.replace(oldHobbies, newHobbies);
  fs.writeFileSync('cloned_site/about.rsc', rsc, 'utf8');
  console.log('Successfully updated about.rsc!');
}

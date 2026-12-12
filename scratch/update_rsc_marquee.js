const fs = require('fs');

const KEEP = ['Python', 'Docker', 'Firebase', 'GitHub', 'FastAPI', 'React', 'JavaScript', 'Node.js'];

function findMatchingBracket(str, openIdx) {
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = openIdx; i < str.length; i++) {
    const ch = str[i];
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (ch === '\\') { esc = true; continue; }
      if (ch === '"') { inStr = false; }
    } else {
      if (ch === '"') { inStr = true; continue; }
      if (ch === '[') depth++;
      else if (ch === ']') {
        depth--;
        if (depth === 0) return i;
      }
    }
  }
  throw new Error('Unmatched bracket at ' + openIdx);
}

// 1. Update index.rsc
let rsc = fs.readFileSync('cloned_site/index.rsc', 'utf8');
const defs = new Map();
for (const line of rsc.split(/\r?\n/)) {
  const m = line.match(/^([0-9a-f]+):(\["\$","li",.*)$/);
  if (m) defs.set(m[1], m[2]);
}

const marker = '"toolkit-track","aria-label":"Key skills and technologies","children":[';
const start = rsc.indexOf(marker);
if (start < 0) throw new Error('toolkit-track not found in index.rsc');
const arrStart = start + marker.length - 1;
const arrEnd = findMatchingBracket(rsc, arrStart);
const childrenArr = JSON.parse(rsc.slice(arrStart, arrEnd + 1));

const resolved = childrenArr.map(item => {
  if (typeof item === 'string' && item.startsWith('$L')) {
    const raw = defs.get(item.slice(2));
    if (!raw) throw new Error('Missing $L def for ' + item);
    return JSON.parse(raw);
  }
  return item;
});

const firstHalf = resolved.slice(0, 27);
const secondHalf = resolved.slice(27, 54);
const pick = (half, offset) =>
  KEEP.map((name, idx) => {
    const item = half.find(el => el[3] && el[3]['data-name'] === name);
    if (!item) throw new Error('Missing ' + name);
    const clone = JSON.parse(JSON.stringify(item));
    clone[2] = `${name}-${idx + offset}`;
    clone[3].style['--i'] = idx;
    return clone;
  });

const rscItems = [...pick(firstHalf, 0), ...pick(secondHalf, KEEP.length)];
rsc = rsc.slice(0, arrStart) + JSON.stringify(rscItems) + rsc.slice(arrEnd + 1);
fs.writeFileSync('cloned_site/index.rsc', rsc, 'utf8');
console.log('Updated cloned_site/index.rsc toolkit-track to', rscItems.length, 'items');

// Extract the complete valid 2d: line from index.rsc
const dStart = rsc.indexOf('2d:');
const dEnd = rsc.indexOf('\n', dStart);
const valid2dLine = rsc.slice(dStart, dEnd).replace(/\r$/, '') + '\n';
JSON.parse(valid2dLine.slice(3)); // verify valid JSON

// 2. Replace the entire 2d: Flight push in index.html
let html = fs.readFileSync('cloned_site/index.html', 'utf8');
const hMarker = 'self.__next_f.push([1,"2d:';
const hStart = html.indexOf(hMarker);
if (hStart < 0) throw new Error('Could not find 2d: push in index.html');
const hEnd = html.indexOf('])</script>', hStart);
if (hEnd < 0) throw new Error('Could not find end of 2d: push in index.html');

const newPush = 'self.__next_f.push(' + JSON.stringify([1, valid2dLine]) + ')';
html = html.slice(0, hStart) + newPush + html.slice(hEnd + 2);
fs.writeFileSync('cloned_site/index.html', html, 'utf8');

// Validate Flight script in index.html
const pushed = [];
new Function('self', newPush)({ __next_f: pushed });
JSON.parse(pushed[0][1].slice(3));
console.log('Updated and validated cloned_site/index.html 2d: Flight script!');

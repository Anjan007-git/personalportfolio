const cp = require('child_process');
const f1 = cp.execSync('git show 4a4a0b3:cloned_site/index.html').toString();
const f2 = cp.execSync('git show cd2ba4b:cloned_site/index.html').toString();

function diffStrings(s1, s2) {
  let i = 0;
  while (i < s1.length && i < s2.length && s1[i] === s2[i]) i++;
  let j1 = s1.length - 1, j2 = s2.length - 1;
  while (j1 >= i && j2 >= i && s1[j1] === s2[j2]) { j1--; j2--; }
  return {
    start: i,
    oldPart: s1.slice(i, j1 + 1),
    newPart: s2.slice(i, j2 + 1),
    contextBefore: s1.slice(Math.max(0, i - 40), i),
    contextAfter: s1.slice(j1 + 1, j1 + 41)
  };
}

console.log('INDEX.HTML DIFF:');
console.log(JSON.stringify(diffStrings(f1, f2), null, 2));

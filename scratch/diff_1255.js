const cp = require('child_process');
const f1 = cp.execSync('git show 7de5d50~1:cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js').toString();
const f2 = cp.execSync('git show 7de5d50:cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js').toString();

function diffStrings(s1, s2) {
  let i = 0;
  while (i < s1.length && i < s2.length && s1[i] === s2[i]) i++;
  let j1 = s1.length - 1, j2 = s2.length - 1;
  while (j1 >= i && j2 >= i && s1[j1] === s2[j2]) { j1--; j2--; }
  return {
    start: i,
    oldPart: s1.slice(i, j1 + 1),
    newPart: s2.slice(i, j2 + 1)
  };
}

const diff = diffStrings(f1, f2);
console.log('OLD PART LENGTH:', diff.oldPart.length);
console.log('NEW PART LENGTH:', diff.newPart.length);
console.log('NEW PART (first 500 chars):', diff.newPart.slice(0, 500));
console.log('NEW PART (last 500 chars):', diff.newPart.slice(-500));

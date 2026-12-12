const fs = require('fs');

const rsc = fs.readFileSync('cloned_site/index.rsc', 'utf8');

const tIdx = rsc.indexOf('15:T925,');
console.log('tIdx:', tIdx);
const chunkData = rsc.slice(tIdx + '15:T925,'.length);
console.log('First 60 chars of data:\n', chunkData.slice(0, 60));
console.log('Chars around 2341:\n', chunkData.slice(2320, 2360));

const fs = require('fs');

const chunkFile = 'cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js';
let content = fs.readFileSync(chunkFile, 'utf8');

const target = 'if(!t.reason){console.error("ENQUEUE ERROR on chunk:",t';
const replacement = 'if(!t.reason){console.error("ENQUEUE ERROR on chunk keys:",Object.keys(t),"t:",JSON.stringify(t),"data:",String(r).slice(0,120));return;}if(!t.reason){';

content = content.replace(target, replacement);
fs.writeFileSync(chunkFile, content, 'utf8');
console.log('Updated 1255 chunk log');

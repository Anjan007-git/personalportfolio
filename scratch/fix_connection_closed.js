const fs = require('fs');

const chunk = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'utf8');

const target = 'if(a.done)r||F(e,Error("Connection closed."));';
console.log('Found target?', chunk.includes(target));

if (chunk.includes(target)) {
  const updated = chunk.replace(target, 'if(a.done)return;');
  fs.writeFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', updated, 'utf8');
  console.log('Replaced Connection closed error with safe return!');
}

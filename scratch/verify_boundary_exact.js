const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js', 'utf8');

const idx88785 = content.indexOf('88785:');
console.log('88785:');
console.log(content.substring(idx88785, idx88785 + 700));

const idx66001 = content.indexOf('onCaughtError:function(){return s}');
console.log('\n66001:');
console.log(content.substring(idx66001 - 50, idx66001 + 500));

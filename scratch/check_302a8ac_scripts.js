const cp = require('child_process');
const html = cp.execSync('git show 302a8ac:cloned_site/work.html').toString();
console.log('Script in 302a8ac work.html:');
const matches = html.match(/src="\/_next\/static\/chunks\/[^"]+"/g);
console.log(matches);

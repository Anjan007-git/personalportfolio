const cp = require('child_process');
const f = cp.execSync('git show cd2ba4b:cloned_site/work.html').toString();
console.log('has 10:', f.includes('All<span class="ml-1.5 text-white/60">10</span>'));
console.log('has 04:', f.includes('All<span class="ml-1.5 text-white/60">04</span>'));

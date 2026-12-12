const fs = require('fs');

const html = fs.readFileSync('cloned_site/index.html', 'utf8');

// Find 15:T
const idx1 = html.indexOf('15:T');
console.log('Context of 15:T in index.html:');
console.log(html.slice(idx1, idx1 + 400));

// Find the script tags following 15:T
const scriptStart = html.indexOf('<script>self.__next_f.push', idx1);
const scriptEnd = html.indexOf('</script>', scriptStart);
console.log('Next script tag:');
console.log(html.slice(scriptStart, scriptStart + 200));
console.log('End of that script tag:');
console.log(html.slice(scriptEnd - 100, scriptEnd + 20));

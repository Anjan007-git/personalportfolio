const fs = require('fs');

const html = fs.readFileSync('cloned_site/about.html', 'utf8');

function showContext(str, label) {
  let idx = 0;
  while ((idx = html.indexOf(str, idx)) !== -1) {
    console.log(`=== ${label} at ${idx} in about.html ===`);
    console.log(html.slice(Math.max(0, idx - 100), idx + str.length + 100));
    idx += str.length;
  }
}

showContext('TB®', 'TB®');
showContext('9.04', '9.04');
showContext('Electric guitar', 'Electric guitar');
showContext('Astrophotography', 'Astrophotography');

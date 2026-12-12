const fs = require('fs');

const layoutJs = fs.readFileSync('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js', 'utf8');

const idx = layoutJs.indexOf('aspect-square w-[min(190px,16vw)]');
if (idx !== -1) {
  console.log('Context of navbar preview in layout js:');
  console.log(layoutJs.slice(Math.max(0, idx - 300), idx + 300));
} else {
  console.log('not found');
}

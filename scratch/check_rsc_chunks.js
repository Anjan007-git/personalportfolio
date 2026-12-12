const fs = require('fs');

const indexHtml = fs.readFileSync('cloned_site/index.html', 'utf8');

// Extract all self.__next_f.push calls
const pushes = [];
const re = /self\.__next_f\.push\(\[([0-9]+),\s*(".*?")\]\)/gs;
let m;
while ((m = re.exec(indexHtml)) !== null) {
  try {
    pushes.push([parseInt(m[1]), JSON.parse(m[2])]);
  } catch (e) {
    console.error('Error parsing push:', e.message);
  }
}

console.log('Total pushes in index.html:', pushes.length);

// Now let us inspect all chunk IDs defined across pushes
// RSC chunk format: `<id>:<type><data>` or `<id>:<data>`
// e.g. `1e:I[...]` (module) or `1f:{"..."}` (model)
const chunkDefs = new Map();

pushes.forEach(([type, str], pushIdx) => {
  const lines = str.split('\n');
  lines.forEach((line, lineIdx) => {
    if (!line.trim()) return;
    const colonIdx = line.indexOf(':');
    if (colonIdx > 0 && colonIdx < 10) {
      const id = line.slice(0, colonIdx);
      const rest = line.slice(colonIdx + 1);
      const kind = rest[0]; // e.g. 'I' for module, or '[' / '{' for model, or 'T' for binary/text
      if (chunkDefs.has(id)) {
        console.log(`Duplicate chunk ID ${id} at push ${pushIdx}, line ${lineIdx}!`);
        console.log('  Previous:', chunkDefs.get(id));
        console.log('  Current line:', line.slice(0, 100));
      } else {
        chunkDefs.set(id, { pushIdx, lineIdx, kind, preview: line.slice(0, 60) });
      }
    }
  });
});

console.log('Finished checking chunk definitions in index.html.');

const fs = require("fs");
const content = fs.readFileSync("cloned_site/about.html", "utf8");

const re = /<img[^>]+>/g;
let m;
let count = 0;
while ((m = re.exec(content)) !== null) {
  count++;
  console.log(`=== IMG ${count} FULL STYLE ===`);
  const tag = m[0];
  const styleMatch = tag.match(/style="([^"]+)"/);
  if (styleMatch) {
    console.log(styleMatch[1]);
  }
}

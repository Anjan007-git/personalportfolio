const fs = require("fs");
const content = fs.readFileSync("cloned_site/about.html", "utf8");

// find all img tags
const re = /<img[^>]+>/g;
let m;
let count = 0;
while ((m = re.exec(content)) !== null) {
  count++;
  console.log(`=== IMG ${count} ===`);
  const tag = m[0];
  console.log(tag.slice(0, 300));
  if (tag.includes("background-image")) {
    console.log("  HAS background-image!");
    const bgMatch = tag.match(/background-image:url\(([^)]+)\)/);
    if (bgMatch) {
      console.log("  BG URL starts with: ", bgMatch[1].slice(0, 100));
      console.log("  BG URL length: ", bgMatch[1].length);
    }
  }
}

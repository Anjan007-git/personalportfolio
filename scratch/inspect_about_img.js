const fs = require("fs");

const content = fs.readFileSync("cloned_site/about.html", "utf8");
const matches = content.match(/<img[^>]*portrait[^>]*>/i) || content.match(/<img[^>]*Anjan[^>]*>/i) || content.match(/Blue%20Rim%20Light%20Portrait/i);
console.log("Match:", matches ? matches[0] : "none");

// Also find the parent element with background-image
const idx = content.indexOf("Blue Rim Light Portrait");
if (idx !== -1) {
  console.log("Context around Blue Rim Light Portrait in about.html:");
  console.log(content.slice(Math.max(0, idx - 500), idx + 500));
}

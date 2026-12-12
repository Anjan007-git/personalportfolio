const fs = require("fs");

const checkInFile = (path, name) => {
  if (!fs.existsSync(path)) return console.log(name, "NOT FOUND");
  const content = fs.readFileSync(path, "utf8");
  console.log("=== " + name + " ===");
  if (content.includes("iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIC")) {
    console.log("  Found Tanish base64 image prefix!");
  }
  if (content.includes("TB®")) {
    console.log("  Found TB®!");
  }
  if (content.includes("9.04")) {
    console.log("  Found 9.04!");
  }
  if (content.includes("Electric guitar")) {
    console.log("  Found Electric guitar!");
  }
  if (content.includes("Astrophotography")) {
    console.log("  Found Astrophotography!");
  }
  if (content.includes("87944")) {
    console.log("  Found 87944!");
  }
};

checkInFile("cloned_site/about.html", "about.html");
checkInFile("cloned_site/about/index.html", "about/index.html");
checkInFile("cloned_site/about.rsc", "about.rsc");
checkInFile("cloned_site/_next/static/chunks/app/(site)/about/page-5c3eb29d251a205e.js", "about/page js");
checkInFile("cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js", "layout js");

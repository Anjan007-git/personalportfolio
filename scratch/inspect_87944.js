const fs = require("fs");

function inspectModule87944(file) {
  const content = fs.readFileSync(file, "utf8");
  const idx = content.indexOf("87944:");
  if (idx !== -1) {
    console.log("=== " + file + " ===");
    console.log(content.slice(idx, idx + 400));
  } else {
    console.log("87944 not found in " + file);
  }
}

inspectModule87944("cloned_site/_next/static/chunks/app/(site)/about/page-5c3eb29d251a205e.js");
inspectModule87944("cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js");

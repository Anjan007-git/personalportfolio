const fs = require('fs');

const anjanCleanB64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIBAMAAAAo6JMLAAAAGFBMVEX///////z+/v7y7+7DopOkeGRTRkMYExI2WEtJAAAAKUlEQVR42mNQYmBi5jd5z/zZRYSJ4T0DswLXC6ZHDP8Yw94bMClcZAIAfacI+8aS5MUAAAAASUVORK5CYII=';
const anjanCleanRawB64 = 'iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIBAMAAAAo6JMLAAAAGFBMVEX///////z+/v7y7+7DopOkeGRTRkMYExI2WEtJAAAAKUlEQVR42mNQYmBi5jd5z/zZRYSJ4T0DswLXC6ZHDP8Yw94bMClcZAIAfacI+8aS5MUAAAAASUVORK5CYII=';

const cardCleanB64 = fs.readFileSync('scratch/card_clean_b64.txt', 'utf8').trim();
const cardCleanRawB64 = cardCleanB64.replace('data:image/png;base64,', '');

// 1. Update JS files (module 87944)
const oldJsBlur = 'blurDataURL:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAIAAABVpBlvAAABC2lDQ1BJQ0MgUHJvZmlsZQAAeJyVkLFOwlAUhr+LJILBOMjAwNCBgUWCDsaBCYaGzRRJKE5tKV2gbW5rfAHZGFjZiItvIK/ghomJg5OPQEh0NtdqysLAmb785885/zkgXgCydRj7sTT0ptYz+9rhJwKhOmA5UcjuEvD9nnjfzti/8gM3coA1UJE9sw+iCBS9hKuK7YQbiu/jMAZxrVjeGC0QA6DqbbG9xU4olX8KNMajO7XrLzcF1+92gBxQJsJAp6nuTyzBI1x9wcEs1ew5LCdQ+ki1ygJOHuB5lWrpT0JLWr9SFsgMh7B5gmMTTl/h6Pb/ETuyqXlldAICPEa4aLTxcaihcUGdcy5/AKbWPz8bOFjoAAAAmklEQVR4nGP89+8fAwMDIyMjAxj8//+f6f///4yMjMcO7L+0a/2/37+gwnduXg+z1DWU4O1sbQGpYmBgEORky3I30ZEU5OXiAKn6/efP//9/Pq7pPtcQ+//z2z9//jCxMDM/fPLy6eMHd78y3n79hZmZmSk3JzciLIJNWvXGDzYbK6uK0hIGbi4eC3PLP9++JSUkCQoIigiLAABWFUJf+cTb2gAAAABJRU5ErkJggg=="';
const newJsBlur = `blurDataURL:"${anjanCleanB64}"`;

const jsFiles = [
  'cloned_site/_next/static/chunks/app/(site)/about/page-5c3eb29d251a205e.js',
  'cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js'
];

jsFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes(oldJsBlur)) {
    content = content.replace(oldJsBlur, newJsBlur);
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated module 87944 blurDataURL in ${file}`);
  } else {
    console.log(`oldJsBlur not found in ${file}`);
  }
});

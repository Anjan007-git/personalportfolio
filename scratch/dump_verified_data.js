const fs = require('fs');

// 1. Extract projects from work.rsc
const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');
const projMatch = workRsc.match(/"projects":(\[.*?\])\}\]/);
if (projMatch) {
  fs.writeFileSync('scratch/verified_projects.json', JSON.stringify(JSON.parse(projMatch[1]), null, 2));
  console.log('Saved scratch/verified_projects.json');
}

// 2. Extract person schema from about.rsc
const aboutRsc = fs.readFileSync('cloned_site/about.rsc', 'utf8');
const personMatch = aboutRsc.match(/\{"@context":"https:\/\/schema\.org","@graph":\[\{"@type":"Person"[^\n]*/);
if (personMatch) {
  console.log('Person schema found in about.rsc');
  fs.writeFileSync('scratch/verified_person_schema.txt', personMatch[0]);
}

// 3. Extract text from about.html (strip tags)
const aboutHtml = fs.readFileSync('cloned_site/about.html', 'utf8');
const mainMatch = aboutHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/);
if (mainMatch) {
  const cleanText = mainMatch[1].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  fs.writeFileSync('scratch/verified_about_text.txt', cleanText);
  console.log('Saved scratch/verified_about_text.txt');
}

// 4. Extract case studies full text
for (const slug of ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']) {
  const html = fs.readFileSync(`cloned_site/work/${slug}.html`, 'utf8');
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  if (m) {
    const clean = m[1].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    fs.writeFileSync(`scratch/verified_${slug}.txt`, clean);
    console.log(`Saved scratch/verified_${slug}.txt`);
  }
}

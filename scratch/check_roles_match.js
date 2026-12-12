const fs = require('fs');
for (const slug of ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']) {
  const html = fs.readFileSync('cloned_site/work/' + slug + '.html', 'utf8');
  const m = html.match(/<dt[^>]*>Role<\/dt><dd[^>]*>(.*?)<\/dd>/);
  const rscM = html.match(/\\"children\\":\\"([^\\"]*(?:Engineer|Developer))\\"/);
  console.log(slug, '| HTML Role:', m ? m[1] : null, '| RSC Role:', rscM ? rscM[1] : null);
}

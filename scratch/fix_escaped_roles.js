const fs = require('fs');

let content = fs.readFileSync('cloned_site/index.html', 'utf8');

content = content.replaceAll(
  '\\\"role\\\":\\\"Frontend & Full Stack Developer\\\"',
  '\\\"role\\\":\\\"AI & Healthcare Applications Engineer\\\"'
);

content = content.replaceAll(
  '\\\"role\\\":\\\"Agentic AI Developer\\\"',
  '\\\"role\\\":\\\"Agentic Systems Engineer\\\"'
);

content = content.replaceAll(
  'Email Infrastructure\\\"],\\\"role\\\":\\\"Full Stack Developer\\\"',
  'Email Infrastructure\\\"],\\\"role\\\":\\\"Full Stack & Automation Engineer\\\"'
);

content = content.replaceAll(
  'Cloud Storage\\\",\\\"Web Application\\\"],\\\"role\\\":\\\"Full Stack Developer\\\"',
  'Cloud Storage\\\",\\\"Web Application\\\"],\\\"role\\\":\\\"Cloud & Full Stack Engineer\\\"'
);

fs.writeFileSync('cloned_site/index.html', content, 'utf8');
console.log('Replaced escaped roles in index.html');

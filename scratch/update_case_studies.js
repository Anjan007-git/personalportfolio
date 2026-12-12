const fs = require('fs');

function updateFiles(files, replacements) {
  files.forEach(f => {
    if (!fs.existsSync(f)) return console.log(f, 'not found');
    let content = fs.readFileSync(f, 'utf8');
    replacements.forEach(([from, to]) => {
      content = content.replaceAll(from, to);
    });
    fs.writeFileSync(f, content, 'utf8');
    console.log('Updated', f);
  });
}

// 1. MediScan
updateFiles(
  [
    'cloned_site/work/mediscan.html',
    'cloned_site/work/mediscan/index.html',
    'cloned_site/work/mediscan.rsc'
  ],
  [
    ['<dd class="text-[1.0625rem]">Frontend & Full Stack Developer</dd>', '<dd class="text-[1.0625rem]">AI &amp; Healthcare Applications Engineer</dd>'],
    ['<dd class="text-[1.0625rem]">Frontend &amp; Full Stack Developer</dd>', '<dd class="text-[1.0625rem]">AI &amp; Healthcare Applications Engineer</dd>'],
    ['"role":"Frontend & Full Stack Developer"', '"role":"AI & Healthcare Applications Engineer"'],
    ['\"role\":\"Frontend & Full Stack Developer\"', '\"role\":\"AI & Healthcare Applications Engineer\"'],
    ['\\\"role\\\":\\\"Frontend & Full Stack Developer\\\"', '\\\"role\\\":\\\"AI & Healthcare Applications Engineer\\\"'],
    ['"Outreach OS"', '"OutreachOS"'],
    ['\"Outreach OS\"', '\"OutreachOS\"'],
    ['\\\"Outreach OS\\\"', '\\\"OutreachOS\\\"']
  ]
);

// 2. OutreachOS
updateFiles(
  [
    'cloned_site/work/outreach-os.html',
    'cloned_site/work/outreach-os/index.html',
    'cloned_site/work/outreach-os.rsc'
  ],
  [
    ['<dd class="text-[1.0625rem]">Full Stack Developer</dd>', '<dd class="text-[1.0625rem]">Full Stack &amp; Automation Engineer</dd>'],
    ['"role":"Full Stack Developer"', '"role":"Full Stack & Automation Engineer"'],
    ['\"role\":\"Full Stack Developer\"', '\"role\":\"Full Stack & Automation Engineer\"'],
    ['\\\"role\\\":\\\"Full Stack Developer\\\"', '\\\"role\\\":\\\"Full Stack & Automation Engineer\\\"'],
    ['"title":"Outreach OS"', '"title":"OutreachOS"'],
    ['\"title\":\"Outreach OS\"', '\"title\":\"OutreachOS\"'],
    ['\\\"title\\\":\\\"Outreach OS\\\"', '\\\"title\\\":\\\"OutreachOS\\\"']
  ]
);

// 3. Quelvyn AI
updateFiles(
  [
    'cloned_site/work/quelvyn-ai.html',
    'cloned_site/work/quelvyn-ai/index.html',
    'cloned_site/work/quelvyn-ai.rsc'
  ],
  [
    ['<dd class="text-[1.0625rem]">Agentic AI Developer</dd>', '<dd class="text-[1.0625rem]">Agentic Systems Engineer</dd>'],
    ['"role":"Agentic AI Developer"', '"role":"Agentic Systems Engineer"'],
    ['\"role\":\"Agentic AI Developer\"', '\"role\":\"Agentic Systems Engineer\"'],
    ['\\\"role\\\":\\\"Agentic AI Developer\\\"', '\\\"role\\\":\\\"Agentic Systems Engineer\\\"'],
    ['"Outreach OS"', '"OutreachOS"'],
    ['\"Outreach OS\"', '\"OutreachOS\"'],
    ['\\\"Outreach OS\\\"', '\\\"OutreachOS\\\"']
  ]
);

// 4. CloudFile Manager
updateFiles(
  [
    'cloned_site/work/cloudfile-manager.html',
    'cloned_site/work/cloudfile-manager/index.html',
    'cloned_site/work/cloudfile-manager.rsc'
  ],
  [
    ['<dd class="text-[1.0625rem]">Full Stack Developer</dd>', '<dd class="text-[1.0625rem]">Cloud &amp; Full Stack Engineer</dd>'],
    ['"role":"Full Stack Developer"', '"role":"Cloud & Full Stack Engineer"'],
    ['\"role\":\"Full Stack Developer\"', '\"role\":\"Cloud & Full Stack Engineer\"'],
    ['\\\"role\\\":\\\"Full Stack Developer\\\"', '\\\"role\\\":\\\"Cloud & Full Stack Engineer\\\"'],
    ['"Outreach OS"', '"OutreachOS"'],
    ['\"Outreach OS\"', '\"OutreachOS\"'],
    ['\\\"Outreach OS\\\"', '\\\"OutreachOS\\\"']
  ]
);

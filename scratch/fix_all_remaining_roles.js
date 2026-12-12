const fs = require('fs');

function replaceInFiles(files, pairs) {
  files.forEach(f => {
    if (!fs.existsSync(f)) return;
    let content = fs.readFileSync(f, 'utf8');
    pairs.forEach(([from, to]) => {
      content = content.replaceAll(from, to);
    });
    fs.writeFileSync(f, content, 'utf8');
    console.log('Processed', f);
  });
}

// 1. MediScan files
replaceInFiles(
  [
    'cloned_site/work/mediscan.html',
    'cloned_site/work/mediscan/index.html',
    'cloned_site/work/mediscan.rsc'
  ],
  [
    ['"children":"Frontend & Full Stack Developer"', '"children":"AI & Healthcare Applications Engineer"'],
    ['\"children\":\"Frontend & Full Stack Developer\"', '\"children\":\"AI & Healthcare Applications Engineer\"'],
    ['\\\"children\\\":\\\"Frontend & Full Stack Developer\\\"', '\\\"children\\\":\\\"AI & Healthcare Applications Engineer\\\"']
  ]
);

// 2. Outreach files
replaceInFiles(
  [
    'cloned_site/work/outreach-os.html',
    'cloned_site/work/outreach-os/index.html',
    'cloned_site/work/outreach-os.rsc'
  ],
  [
    ['"children":"Full Stack Developer"', '"children":"Full Stack & Automation Engineer"'],
    ['\"children\":\"Full Stack Developer\"', '\"children\":\"Full Stack & Automation Engineer\"'],
    ['\\\"children\\\":\\\"Full Stack Developer\\\"', '\\\"children\\\":\\\"Full Stack & Automation Engineer\\\"']
  ]
);

// 3. Quelvyn files
replaceInFiles(
  [
    'cloned_site/work/quelvyn-ai.html',
    'cloned_site/work/quelvyn-ai/index.html',
    'cloned_site/work/quelvyn-ai.rsc'
  ],
  [
    ['"children":"Agentic AI Developer"', '"children":"Agentic Systems Engineer"'],
    ['\"children\":\"Agentic AI Developer\"', '\"children\":\"Agentic Systems Engineer\"'],
    ['\\\"children\\\":\\\"Agentic AI Developer\\\"', '\\\"children\\\":\\\"Agentic Systems Engineer\\\"']
  ]
);

// 4. CloudFile files
replaceInFiles(
  [
    'cloned_site/work/cloudfile-manager.html',
    'cloned_site/work/cloudfile-manager/index.html',
    'cloned_site/work/cloudfile-manager.rsc'
  ],
  [
    ['"children":"Full Stack Developer"', '"children":"Cloud & Full Stack Engineer"'],
    ['\"children\":\"Full Stack Developer\"', '\"children\":\"Cloud & Full Stack Engineer\"'],
    ['\\\"children\\\":\\\"Full Stack Developer\\\"', '\\\"children\\\":\\\"Cloud & Full Stack Engineer\\\"']
  ]
);

// 5. Work page files
replaceInFiles(
  [
    'cloned_site/work.html',
    'cloned_site/work/index.html',
    'cloned_site/work.rsc'
  ],
  [
    ['"role":"Frontend & Full Stack Developer"', '"role":"AI & Healthcare Applications Engineer"'],
    ['\"role\":\"Frontend & Full Stack Developer\"', '\"role\":\"AI & Healthcare Applications Engineer\"'],
    ['\\\"role\\\":\\\"Frontend & Full Stack Developer\\\"', '\\\"role\\\":\\\"AI & Healthcare Applications Engineer\\\"'],
    ['"role":"Agentic AI Developer"', '"role":"Agentic Systems Engineer"'],
    ['\"role\":\"Agentic AI Developer\"', '\"role\":\"Agentic Systems Engineer\"'],
    ['\\\"role\\\":\\\"Agentic AI Developer\\\"', '\\\"role\\\":\\\"Agentic Systems Engineer\\\"'],
    // Outreach role
    ['"slug":"outreach-os","title":"OutreachOS","tagline":"Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.","summary":"A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email sequences, track real-time engagement, and manage lead pipelines.","role":"Full Stack Developer"', '"slug":"outreach-os","title":"OutreachOS","tagline":"AI-Powered Outreach & CRM Platform with Gmail integration and Gemini AI assistance.","summary":"A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email sequences, track real-time engagement, and manage lead pipelines.","role":"Full Stack & Automation Engineer"'],
    ['copy synthesis.","role":"Full Stack Developer","year":2026,"status":"Active Development"', 'copy synthesis.","role":"Full Stack & Automation Engineer","year":2026,"status":"Active Development"'],
    ['copy synthesis.\",\"role\":\"Full Stack Developer\",\"year\":2026,\"status\":\"Active Development\"', 'copy synthesis.\",\"role\":\"Full Stack & Automation Engineer\",\"year\":2026,\"status\":\"Active Development\"'],
    ['copy synthesis.\\\",\\\"role\\\":\\\"Full Stack Developer\\\",\\\"year\\\":2026,\\\"status\\\":\\\"Active Development\\\"', 'copy synthesis.\\\",\\\"role\\\":\\\"Full Stack & Automation Engineer\\\",\\\"year\\\":2026,\\\"status\\\":\\\"Active Development\\\"'],
    // Cloudfile role
    ['"slug":"cloudfile-manager","title":"CloudFile Manager","tagline":"Cloud asset storage and file management application with local and cloud uploads.","summary":"A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.","role":"Full Stack Developer"', '"slug":"cloudfile-manager","title":"CloudFile Manager","tagline":"Cloud-Based File Management Platform with local and cloud uploads.","summary":"A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.","role":"Cloud & Full Stack Engineer"'],
    ['Google AI Studio integration.","role":"Full Stack Developer","year":2026,"status":"Production Prototype"', 'Google AI Studio integration.","role":"Cloud & Full Stack Engineer","year":2026,"status":"Production Prototype"'],
    ['Google AI Studio integration.\",\"role\":\"Full Stack Developer\",\"year\":2026,\"status\":\"Production Prototype\"', 'Google AI Studio integration.\",\"role\":\"Cloud & Full Stack Engineer\",\"year\":2026,\"status\":\"Production Prototype\"'],
    ['Google AI Studio integration.\\\",\\\"role\\\":\\\"Full Stack Developer\\\",\\\"year\\\":2026,\\\"status\\\":\\\"Production Prototype\\\"', 'Google AI Studio integration.\\\",\\\"role\\\":\\\"Cloud & Full Stack Engineer\\\",\\\"year\\\":2026,\\\"status\\\":\\\"Production Prototype\\\"']
  ]
);

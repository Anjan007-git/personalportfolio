import os
import re
import json
import shutil

print("=== STARTING FULL PHASE 1 EXECUTION ===")

PROJECTS = [
    {
        "id": 1,
        "slug": "mediscan",
        "title": "MediScan",
        "tagline": "AI-powered medical scan analysis and clinical diagnostic assistance platform.",
        "summary": "A diagnostic imaging platform that processes MRI, CT, and X-ray scans with deep learning models, generating structured clinical findings, anomaly localization, and patient-ready reports.",
        "role": "System Architecture & ML Engineering",
        "year": 2026,
        "status": "Production Prototype",
        "categories": ["AI/ML", "Healthcare", "Computer Vision", "Full Stack"],
        "stack": ["Python", "PyTorch", "FastAPI", "React", "Next.js", "Tailwind CSS", "Docker", "OpenCV"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/mediscan"}],
        "cover": {"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan diagnostic imaging analysis dashboard", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan interface showing MRI anomaly localization", "kind": "image"}
        ],
        "accentColor": "#3B82F6",
        "featured": True,
        "published": True,
        "sortOrder": 1,
        "seoTitle": "MediScan — AI Diagnostic Imaging Platform",
        "seoDescription": "MediScan by Anjan Prajapati: AI-powered medical scan analysis and clinical diagnostic assistance platform.",
        "updatedAt": "2026-11-20T00:00:00.000Z",
        "problem": "Clinical imaging workloads face severe turnaround delays and diagnostic bottlenecks, especially in high-volume radiological practices where cross-verification is labor-intensive.",
        "solution": "MediScan provides automated anomaly detection, anatomical segmentation, and preliminary diagnostic reporting to assist medical professionals with fast, reliable cross-validation.",
        "architecture": "Dual-stage inference pipeline featuring CNN and Vision-Transformer feature extractors, decoupled inference workers via FastAPI microservices, and a high-performance Next.js interface with DICOM viewer support.",
        "next": {"slug": "outreach-os", "title": "Outreach OS"}
    },
    {
        "id": 2,
        "slug": "outreach-os",
        "title": "Outreach OS",
        "tagline": "Autonomous outbound campaign orchestration and lead intelligence engine.",
        "summary": "An automated B2B outbound infrastructure that enriches prospect data, synthesizes personalized multi-touch communication, and monitors engagement across communication channels.",
        "role": "Lead Architect & Developer",
        "year": 2026,
        "status": "Active Development",
        "categories": ["Autonomous Agents", "SaaS", "Automation", "Full Stack"],
        "stack": ["TypeScript", "Node.js", "Next.js", "PostgreSQL", "Redis", "BullMQ", "Tailwind CSS", "OpenAI API"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/outreach-os"}],
        "cover": {"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "Outreach OS campaign pipeline and automation dashboard", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "Outreach OS automated email sequence view", "kind": "image"}
        ],
        "accentColor": "#8B5CF6",
        "featured": True,
        "published": True,
        "sortOrder": 2,
        "seoTitle": "Outreach OS — Autonomous Outbound Engine",
        "seoDescription": "Outreach OS by Anjan Prajapati: Autonomous outbound campaign orchestration and lead intelligence engine.",
        "updatedAt": "2026-11-15T00:00:00.000Z",
        "problem": "Traditional outbound workflows suffer from fragmented data pipelines, generic spam-like templates, and manual deliverability monitoring across separate tools.",
        "solution": "Outreach OS orchestrates dynamic lead enrichment, intent-based context generation, queue-backed deliverability controls, and real-time response classification.",
        "architecture": "Event-driven worker architecture utilizing BullMQ and Redis for throttled deliverability queues, PostgreSQL for state management, and an interactive dashboard for pipeline analytics.",
        "next": {"slug": "quelvyn-ai", "title": "Quelvyn AI"}
    },
    {
        "id": 3,
        "slug": "quelvyn-ai",
        "title": "Quelvyn AI",
        "tagline": "Multi-agent system engineering framework and autonomous task orchestration platform.",
        "summary": "A modular framework for coordinating specialized LLM agents, dynamic memory retrieval, and deterministic tool execution across enterprise workflows.",
        "role": "Agentic AI Engineer",
        "year": 2026,
        "status": "Core Framework",
        "categories": ["Generative AI", "Agentic Systems", "LLM Orchestration", "Python"],
        "stack": ["Python", "LangChain", "FastAPI", "Vector DB", "ChromaDB", "React", "WebSockets", "Docker"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/quelvyn-ai"}],
        "cover": {"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI multi-agent orchestration topology graph", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI execution graph and live agent steps", "kind": "image"}
        ],
        "accentColor": "#10B981",
        "featured": True,
        "published": True,
        "sortOrder": 3,
        "seoTitle": "Quelvyn AI — Multi-Agent System Framework",
        "seoDescription": "Quelvyn AI by Anjan Prajapati: Multi-agent system engineering framework and autonomous task orchestration platform.",
        "updatedAt": "2026-11-10T00:00:00.000Z",
        "problem": "Single-prompt LLM architectures degrade on long-horizon, multi-step tasks requiring external verification, persistent context, and specialized sub-tasks.",
        "solution": "Quelvyn AI establishes a coordinator-worker topology with partitioned episodic memory, structured schema-based tool routing, and automated self-correction loops.",
        "architecture": "Graph-based execution DAG with state checkpoints, dynamic tool sandboxing, asynchronous message queues, and real-time step streaming over WebSockets.",
        "next": {"slug": "cloudfile-manager", "title": "CloudFile Manager"}
    },
    {
        "id": 4,
        "slug": "cloudfile-manager",
        "title": "CloudFile Manager",
        "tagline": "High-throughput cloud storage and distributed file management service.",
        "summary": "A secure cloud asset storage and lifecycle management platform featuring chunked multipart uploads, fine-grained access control, and edge-cached asset distribution.",
        "role": "Backend & Cloud Engineer",
        "year": 2026,
        "status": "Production Service",
        "categories": ["Cloud Infrastructure", "Distributed Systems", "Full Stack", "Security"],
        "stack": ["Go", "Node.js", "React", "AWS S3 / Cloud Storage", "Redis", "PostgreSQL", "Docker", "Tailwind CSS"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/cloudfile-manager"}],
        "cover": {"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager distributed file explorer", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager upload metrics and asset lifecycle view", "kind": "image"}
        ],
        "accentColor": "#F59E0B",
        "featured": True,
        "published": True,
        "sortOrder": 4,
        "seoTitle": "CloudFile Manager — Distributed Cloud Storage",
        "seoDescription": "CloudFile Manager by Anjan Prajapati: High-throughput cloud storage and distributed file management service.",
        "updatedAt": "2026-11-05T00:00:00.000Z",
        "problem": "Managing large file uploads across distributed teams often leads to timeout failures, unmanaged bandwidth costs, and complex permissions.",
        "solution": "CloudFile Manager offers resilient multipart parallel uploading, presigned direct-to-cloud streams, automatic format transcode triggers, and role-based sharing.",
        "architecture": "Resilient direct-to-storage presigned upload architecture with checksum verification, webhook-driven lifecycle metadata sync, and responsive search indexing.",
        "next": {"slug": "mediscan", "title": "MediScan"}
    }
]

# 1. Update index.html and index.rsc
print("--- 1. Updating index.html and index.rsc ---")
for file_path in ['cloned_site/index.html', 'cloned_site/index.rsc']:
    with open(file_path, 'r', encoding='utf-8') as f:
        c = f.read()

    # Replace college and degree
    c = c.replace('MIT World Peace University, Pune', 'Shree LR Tiwari College of Engineering, Mumbai')
    c = c.replace('MIT World Peace University', 'Shree LR Tiwari College of Engineering, Mumbai')
    c = c.replace('MIT-WPU', 'Shree LR Tiwari College of Engineering')
    c = c.replace('B.Tech (AI and Data Science)', "Bachelor's Degree")
    c = c.replace('B.Tech in Artificial Intelligence &amp; Data Science', "Bachelor's Degree")
    c = c.replace('Last semester CGPA: 9.04.', 'Engineering Undergraduate.')
    c = c.replace('2023 – 2029', 'Undergraduate')

    # Replace internship
    c = c.replace('Stark Digital Media Services', 'Lenovo')
    c = c.replace('https://www.starkdigital.net/', 'https://www.lenovo.com/')
    c = c.replace('AI intern', 'Gen AI and Agentic System Engineering Intern')

    # Replace cooked_guitarist
    c = c.replace('cooked_guitarist', 'Anjanp979694')

    # Replace Top 100 award
    c = c.replace('"award":["Top 100 — Google Solution Challenge 2026"],', '')
    c = c.replace('"Top 100 — Google Solution Challenge 2026"', '"Gen AI and Agentic Systems"')

    # Replace schema itemListElement with 4 projects
    old_item_list_re = r'\{"@type":"ItemList","name":"Featured work","itemListElement":\[.*?\]\}'
    new_items = [
        {
            "@type": "ListItem",
            "position": i + 1,
            "name": p["title"],
            "description": p["tagline"],
            "url": f"https://anjanprajapati.vercel.app/work/{p['slug']}"
        }
        for i, p in enumerate(PROJECTS)
    ]
    new_item_list = json.dumps({"@type": "ItemList", "name": "Featured work", "itemListElement": new_items}, separators=(',', ':'))
    c = re.sub(old_item_list_re, lambda m: new_item_list, c)

    # In index.html, update project cards
    c = c.replace('/work/rapid-crisis-response', '/work/mediscan')
    c = c.replace('/work/credzen', '/work/outreach-os')
    c = c.replace('/work/mediq', '/work/quelvyn-ai')
    c = c.replace('/work/ajinkya-jadhav-photography', '/work/cloudfile-manager')

    # Replace project labels in cards
    c = c.replace('Rapid Crisis Response', 'MediScan')
    c = c.replace('CredZen', 'Outreach OS')
    c = c.replace('MediQ', 'Quelvyn AI')
    c = c.replace('Ajinkya Jadhav Photography', 'CloudFile Manager')

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(c)
    print(f"Updated {file_path}")

# 2. Update work.html, work/index.html, and work.rsc
print("--- 2. Updating work files ---")
with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    work_rsc = f.read()

lines = work_rsc.split('\n')
new_lines = []
for line in lines:
    if line.startswith('17:'):
        payload = ["$", "$L22", None, {"projects": PROJECTS}]
        new_lines.append('17:' + json.dumps(payload, separators=(',', ':')))
    else:
        new_lines.append(line)

with open('cloned_site/work.rsc', 'w', encoding='utf-8') as f:
    f.write('\n'.join(new_lines))
print("Updated cloned_site/work.rsc")

for work_html_path in ['cloned_site/work.html', 'cloned_site/work/index.html']:
    if os.path.exists(work_html_path):
        with open(work_html_path, 'r', encoding='utf-8') as f:
            html = f.read()

        def replace_push_17(m):
            payload = ["$", "$L22", None, {"projects": PROJECTS}]
            encoded = json.dumps('17:' + json.dumps(payload, separators=(',', ':')))[1:-1]
            return f'self.__next_f.push([1,"{encoded}"])'

        html = re.sub(r'self\.__next_f\.push\(\[1,"17:\[\\"\$\\".*?\]"\]\)', replace_push_17, html)

        # Replace project cards in HTML
        html = html.replace('/work/rapid-crisis-response', '/work/mediscan')
        html = html.replace('/work/credzen', '/work/outreach-os')
        html = html.replace('/work/mediq', '/work/quelvyn-ai')
        html = html.replace('/work/ajinkya-jadhav-photography', '/work/cloudfile-manager')
        html = html.replace('Rapid Crisis Response', 'MediScan')
        html = html.replace('CredZen', 'Outreach OS')
        html = html.replace('MediQ', 'Quelvyn AI')
        html = html.replace('Ajinkya Jadhav Photography', 'CloudFile Manager')

        with open(work_html_path, 'w', encoding='utf-8') as f:
            f.write(html)
        print(f"Updated {work_html_path}")

# 3. Create detail routes for the 4 projects
print("--- 3. Creating detail routes for 4 projects ---")
# Use rapid-crisis-response as base template
with open('cloned_site/work/rapid-crisis-response.html', 'r', encoding='utf-8') as f:
    base_html = f.read()

with open('cloned_site/work/rapid-crisis-response.rsc', 'r', encoding='utf-8') as f:
    base_rsc = f.read()

for p in PROJECTS:
    slug = p['slug']
    title = p['title']
    tagline = p['tagline']
    summary = p['summary']
    role = p['role']
    status = p['status']
    problem = p['problem']
    solution = p['solution']
    architecture = p['architecture']
    stack_str = ', '.join(p['stack'])
    next_slug = p['next']['slug']
    next_title = p['next']['title']

    # Custom HTML for project
    proj_html = base_html
    proj_html = re.sub(r'<title>.*?</title>', f'<title>{title} — Anjan Prajapati</title>', proj_html)
    proj_html = proj_html.replace('Rapid Crisis Response', title)
    proj_html = proj_html.replace('AI emergency coordination for hospitality venues, from panic button to staff brief.', tagline)
    proj_html = proj_html.replace('In most hotels an emergency starts with a walkie-talkie. Someone hits a panic button, someone else radios a room number, and the right people with the right skills may or may not be listening. The minutes lost in that hand-off are the ones that matter.', problem)
    proj_html = proj_html.replace('When an alert fires, Gemini writes a concise situation brief and a tailored action checklist, routes tasks to available staff based on skills and location, and broadcasts a live common operating picture to all responders on duty.', solution)
    proj_html = proj_html.replace('A Raspberry Pi running a custom Linux build handles local device polling and radio-frequency triggers. In the cloud, FastAPI microservices orchestrate alert intake, state machine transitions, and Gemini 1.5 Pro calls.', architecture)
    proj_html = proj_html.replace('Top 100 — Google Solution Challenge 2026', f'{title} Core')
    proj_html = proj_html.replace('Hackathon prototype', status)
    proj_html = proj_html.replace('/work/credzen', f'/work/{next_slug}')
    proj_html = proj_html.replace('CredZen', next_title)
    proj_html = proj_html.replace('https://github.com/Anjan007-git/Rapid-Crisis-Response', p['links'][0]['url'])

    # Write slug.html and slug/index.html
    html_file = f'cloned_site/work/{slug}.html'
    dir_path = f'cloned_site/work/{slug}'
    os.makedirs(dir_path, exist_ok=True)
    dir_index_html = os.path.join(dir_path, 'index.html')

    with open(html_file, 'w', encoding='utf-8') as f:
        f.write(proj_html)
    with open(dir_index_html, 'w', encoding='utf-8') as f:
        f.write(proj_html)

    # Custom RSC for project
    proj_rsc = base_rsc
    proj_rsc = proj_rsc.replace('Rapid Crisis Response', title)
    proj_rsc = proj_rsc.replace('rapid-crisis-response', slug)
    proj_rsc = proj_rsc.replace('AI emergency coordination for hospitality venues, from panic button to staff brief.', tagline)
    proj_rsc = proj_rsc.replace('https://github.com/Anjan007-git/Rapid-Crisis-Response', p['links'][0]['url'])
    proj_rsc = proj_rsc.replace('Top 100 — Google Solution Challenge 2026', f'{title} Core')
    proj_rsc = proj_rsc.replace('Hackathon prototype', status)
    proj_rsc = proj_rsc.replace('/work/credzen', f'/work/{next_slug}')
    proj_rsc = proj_rsc.replace('CredZen', next_title)

    rsc_file = f'cloned_site/work/{slug}.rsc'
    with open(rsc_file, 'w', encoding='utf-8') as f:
        f.write(proj_rsc)

    print(f"Created routes for {slug}: .html, /index.html, .rsc")

# 4. Remove 10 obsolete project files and folders in work/
print("--- 4. Removing obsolete project files and folders ---")
old_slugs = [
    'rapid-crisis-response', 'credzen', 'awesome-dev-agents',
    'fifa-2026-dashboard', 'ajinkya-jadhav-photography',
    'ignisia-26', 'mediq', 'blucarbon', 'siri', 'sre-copilot'
]

for s in old_slugs:
    paths_to_delete = [
        f'cloned_site/work/{s}.html',
        f'cloned_site/work/{s}.rsc',
        f'cloned_site/work/{s}'
    ]
    for p in paths_to_delete:
        if os.path.isfile(p):
            os.remove(p)
            print(f"Deleted file: {p}")
        elif os.path.isdir(p):
            shutil.rmtree(p)
            print(f"Deleted directory: {p}")

# 5. Update sitemap.xml
print("--- 5. Updating sitemap.xml ---")
sitemap_path = 'cloned_site/sitemap.xml'
if os.path.exists(sitemap_path):
    with open(sitemap_path, 'r', encoding='utf-8') as f:
        sm = f.read()
    
    # Remove old project urls
    for s in old_slugs:
        sm = re.sub(rf'<url>\s*<loc>https://anjanprajapati\.vercel\.app/work/{s}</loc>.*?</url>', '', sm, flags=re.DOTALL)
    
    # Add new project urls if not present
    new_urls = ""
    for p in PROJECTS:
        u = f"https://anjanprajapati.vercel.app/work/{p['slug']}"
        if u not in sm:
            new_urls += f"\n  <url>\n    <loc>{u}</loc>\n    <lastmod>2026-11-20</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>"
    
    sm = sm.replace('</urlset>', f'{new_urls}\n</urlset>')
    with open(sitemap_path, 'w', encoding='utf-8') as f:
        f.write(sm)
    print("Updated sitemap.xml")

# 6. Quarantine anjan-prajapati-cv.pdf
print("--- 6. Quarantining anjan-prajapati-cv.pdf ---")
cv_path = 'cloned_site/anjan-prajapati-cv.pdf'
if os.path.exists(cv_path):
    quarantine_dir = 'quarantine'
    os.makedirs(quarantine_dir, exist_ok=True)
    shutil.move(cv_path, os.path.join(quarantine_dir, 'tanish-original-cv.pdf'))
    print(f"Quarantined {cv_path} -> quarantine/tanish-original-cv.pdf")

print("=== FULL PHASE 1 EXECUTION COMPLETE ===")

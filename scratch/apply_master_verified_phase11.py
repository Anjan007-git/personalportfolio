import os
import re
import json
import shutil

print("=== STARTING MASTER VERIFIED PHASE 1.1 SCRIPT ===")

DEGREE_OFFICIAL = "Bachelor of Engineering (B.E.) in Cloud Computing and Data Engineering"
COLLEGE_OFFICIAL = "Shree L.R. Tiwari College of Engineering, University of Mumbai"

PROJECTS = [
    {
        "id": 1,
        "slug": "mediscan",
        "title": "MediScan",
        "tagline": "Web application designed to analyze medicines and provide structured pharmaceutical information.",
        "summary": "A modern web application built to analyze medicines and present users with reliable insights including usage, composition, precautions, and safety guidelines in an accessible interface.",
        "role": "Frontend & Full Stack Developer",
        "year": 2026,
        "status": "Production Prototype",
        "categories": ["Healthcare Utility", "Web Application", "TypeScript"],
        "stack": ["React", "TypeScript", "Vite", "Tailwind CSS", "Shadcn UI", "Supabase"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/mediscan"}],
        "cover": {"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan medicine analyzer dashboard", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan interface showing medicine search and drug profile", "kind": "image"}
        ],
        "accentColor": "#3B82F6",
        "featured": True,
        "published": True,
        "sortOrder": 1,
        "seoTitle": "MediScan — Medicine Analyzer",
        "seoDescription": "MediScan by Anjan Prajapati: Web application designed to analyze medicines and provide structured pharmaceutical information.",
        "updatedAt": "2026-11-20T00:00:00.000Z",
        "problem": "Patients and consumers frequently encounter dense, confusing medication packaging and struggle to quickly find clear information on uses, dosage precautions, and contraindications.",
        "solution": "MediScan simplifies medicine comprehension by extracting and formatting critical drug details into an intuitive, accessible layout with structured safety insights.",
        "architecture": "Single-page responsive frontend built with React, Vite, and TypeScript, styled with Tailwind CSS and Radix UI components, with data persistence and backend services on Supabase.",
        "next": {"slug": "outreach-os", "title": "OutreachOS"}
    },
    {
        "id": 2,
        "slug": "outreach-os",
        "title": "OutreachOS",
        "tagline": "Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
        "summary": "A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email campaigns, monitor message status, and assist with copy synthesis.",
        "role": "Full Stack Developer",
        "year": 2026,
        "status": "Active Development",
        "categories": ["Automation", "Email Infrastructure", "Full Stack"],
        "stack": ["React", "TypeScript", "Node.js", "Express", "Vite", "Tailwind CSS", "Gmail API", "Google Gemini AI"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/OutreachOS"}],
        "cover": {"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "OutreachOS campaign pipeline and automation dashboard", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "OutreachOS campaign view", "kind": "image"}
        ],
        "accentColor": "#8B5CF6",
        "featured": True,
        "published": True,
        "sortOrder": 2,
        "seoTitle": "OutreachOS — Email Outreach & Automation Platform",
        "seoDescription": "OutreachOS by Anjan Prajapati: Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
        "updatedAt": "2026-11-15T00:00:00.000Z",
        "problem": "Manual email outreach across growing contact lists is repetitive, prone to inconsistent messaging, and difficult to track across personal campaigns.",
        "solution": "OutreachOS integrates contact management, automated dispatch scheduling, and Gemini AI writing assistance directly into a unified Gmail-integrated web interface.",
        "architecture": "Decoupled full-stack architecture with a React and Vite client, an Express and Node.js API backend, secure OAuth2 Gmail API integration, and Gemini AI API processing.",
        "next": {"slug": "quelvyn-ai", "title": "Quelvyn AI"}
    },
    {
        "id": 3,
        "slug": "quelvyn-ai",
        "title": "Quelvyn AI",
        "tagline": "Multi-agent system engineering framework and autonomous task orchestration platform.",
        "summary": "A modular architecture exploring coordinated LLM agents, dynamic memory retrieval, and deterministic tool execution for multi-step task workflows.",
        "role": "Agentic AI Developer",
        "year": 2026,
        "status": "In Development",
        "categories": ["Generative AI", "Agentic Systems", "LLM Orchestration"],
        "stack": ["Python", "Agentic Workflows", "LLM APIs", "FastAPI"],
        "links": [{"label": "GitHub (Private / In Dev)", "url": "https://github.com/Anjan007-git/quelvyn-ai"}],
        "cover": {"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI multi-agent orchestration architecture", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI execution graph view", "kind": "image"}
        ],
        "accentColor": "#10B981",
        "featured": True,
        "published": True,
        "sortOrder": 3,
        "seoTitle": "Quelvyn AI — Multi-Agent System Framework",
        "seoDescription": "Quelvyn AI by Anjan Prajapati: Multi-agent system engineering framework and autonomous task orchestration platform.",
        "updatedAt": "2026-11-10T00:00:00.000Z",
        "problem": "Complex technical workflows require multi-step planning, state preservation, and tool execution that exceed the reliability of single-turn LLM calls.",
        "solution": "Quelvyn AI provides an extensible coordinator-agent pattern with partitioned memory and structured tool execution for deterministic task workflows.",
        "architecture": "Graph-based orchestration pipeline with modular task routing, state persistence, and isolated tool execution environments.",
        "next": {"slug": "cloudfile-manager", "title": "CloudFile Manager"}
    },
    {
        "id": 4,
        "slug": "cloudfile-manager",
        "title": "CloudFile Manager",
        "tagline": "Cloud asset storage and file management application with local and cloud uploads.",
        "summary": "A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.",
        "role": "Full Stack Developer",
        "year": 2026,
        "status": "Production Prototype",
        "categories": ["Cloud Storage", "Web Application", "TypeScript"],
        "stack": ["React", "TypeScript", "Node.js", "Express", "Vite", "Firebase", "Firestore", "Google AI Studio"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/Cloudfilemanager"}],
        "cover": {"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager distributed file explorer", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager file upload interface", "kind": "image"}
        ],
        "accentColor": "#F59E0B",
        "featured": True,
        "published": True,
        "sortOrder": 4,
        "seoTitle": "CloudFile Manager — File Management Service",
        "seoDescription": "CloudFile Manager by Anjan Prajapati: Cloud asset storage and file management application with local and cloud uploads.",
        "updatedAt": "2026-11-05T00:00:00.000Z",
        "problem": "Handling asset uploads, category filtering, and metadata storage across multiple team members requires lightweight, reliable cloud storage without unnecessary configuration overhead.",
        "solution": "CloudFile Manager provides direct file uploads, real-time metadata indexing, and cloud-backed storage with an intuitive file browser.",
        "architecture": "Client-server architecture featuring a React and TypeScript frontend, Node.js and Express upload middleware, and Firebase Firestore for document metadata.",
        "next": {"slug": "mediscan", "title": "MediScan"}
    }
]

# 1. Update work.rsc
print("1. Updating work.rsc ...")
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

# 2. Update work.html and work/index.html
print("2. Updating work.html ...")
payload = ["$", "$L22", None, {"projects": PROJECTS}]
encoded_payload = json.dumps('17:' + json.dumps(payload, separators=(',', ':')))[1:-1]
replacement_push = f'self.__next_f.push([1,"{encoded_payload}"])'

for work_path in ['cloned_site/work.html', 'cloned_site/work/index.html']:
    if os.path.exists(work_path):
        with open(work_path, 'r', encoding='utf-8') as f:
            c = f.read()
        c = re.sub(r'self\.__next_f\.push\(\[1,"17:.*?"\]\)', lambda m: replacement_push, c, count=1)
        
        # Trim UL to 4 cards
        m_ul = re.search(r'(<ul[^>]*>)((?:(?!</ul>).)*?)(</ul>)', c, re.DOTALL)
        if m_ul:
            prefix = m_ul.group(1)
            inner = m_ul.group(2)
            suffix = m_ul.group(3)
            lis = re.findall(r'<li[^>]*>.*?</li>', inner, re.DOTALL)
            if len(lis) > 4:
                new_inner = '\n'.join(lis[:4])
                c = c[:m_ul.start()] + prefix + new_inner + suffix + c[m_ul.end():]
        
        with open(work_path, 'w', encoding='utf-8') as f:
            f.write(c)

# 3. Create the 4 project detail files using rapid-crisis-response as template with exact length sync
print("3. Generating 4 project detail files ...")
with open('cloned_site/work/rapid-crisis-response.html', 'r', encoding='utf-8') as f:
    template_html = f.read()
with open('cloned_site/work/rapid-crisis-response.rsc', 'r', encoding='utf-8') as f:
    template_rsc = f.read()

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
    repo_url = p['links'][0]['url']
    next_slug = p['next']['slug']
    next_title = p['next']['title']

    html = template_html
    html = re.sub(r'<title>.*?</title>', f'<title>{title} — Anjan Prajapati</title>', html)
    html = html.replace('Rapid Crisis Response', title)
    html = html.replace('rapid-crisis-response', slug)
    html = html.replace('AI emergency coordination for hospitality venues, from panic button to staff brief.', tagline)
    html = html.replace('https://github.com/Anjan007-git/Rapid-Crisis-Response', repo_url)
    html = html.replace('Hackathon prototype', status)
    html = html.replace('/work/credzen', f'/work/{next_slug}')
    html = html.replace('CredZen', next_title)
    html = html.replace('Top 100 — Google Solution Challenge 2026', f'{title} Core')
    html = html.replace('In most hotels an emergency starts with a walkie-talkie. Someone hits a panic button, someone else radios a room number, and the right people with the right skills may or may not be listening. The minutes lost in that hand-off are the ones that matter.', problem)
    html = html.replace('When an alert fires, Gemini writes a concise situation brief and a tailored action checklist, routes tasks to available staff based on skills and location, and broadcasts a live common operating picture to all responders on duty.', solution)
    html = html.replace('A Raspberry Pi running a custom Linux build handles local device polling and radio-frequency triggers. In the cloud, FastAPI microservices orchestrate alert intake, state machine transitions, and Gemini 1.5 Pro calls.', architecture)

    # Sync Schema 24 length
    pos24 = html.find('24:T')
    if pos24 != -1:
        comma_idx = html.find(',', pos24)
        s24 = html.find('<script>self.__next_f.push([1,"', comma_idx)
        e24 = html.find('"])</script>', s24)
        raw24 = html[s24+len('<script>self.__next_f.push([1,"'):e24]
        decoded24 = json.loads('"' + raw24 + '"')
        bytes24 = len(decoded24.encode('utf-8'))
        hex24 = hex(bytes24)[2:]
        html = html[:pos24] + f"24:T{hex24}," + html[comma_idx+1:]

    # Write files
    os.makedirs(f'cloned_site/work/{slug}', exist_ok=True)
    with open(f'cloned_site/work/{slug}.html', 'w', encoding='utf-8') as f:
        f.write(html)
    with open(f'cloned_site/work/{slug}/index.html', 'w', encoding='utf-8') as f:
        f.write(html)

    rsc = template_rsc
    rsc = rsc.replace('Rapid Crisis Response', title)
    rsc = rsc.replace('rapid-crisis-response', slug)
    rsc = rsc.replace('AI emergency coordination for hospitality venues, from panic button to staff brief.', tagline)
    rsc = rsc.replace('https://github.com/Anjan007-git/Rapid-Crisis-Response', repo_url)
    rsc = rsc.replace('Hackathon prototype', status)
    rsc = rsc.replace('/work/credzen', f'/work/{next_slug}')
    rsc = rsc.replace('CredZen', next_title)
    rsc = rsc.replace('Top 100 — Google Solution Challenge 2026', f'{title} Core')
    with open(f'cloned_site/work/{slug}.rsc', 'w', encoding='utf-8') as f:
        f.write(rsc)
    print(f"Generated clean files for {slug}")

# 4. Remove all 10 obsolete project files from cloned_site/work/
print("4. Deleting 10 obsolete case study folders and files ...")
old_slugs = [
    'rapid-crisis-response', 'credzen', 'awesome-dev-agents',
    'fifa-2026-dashboard', 'ajinkya-jadhav-photography',
    'ignisia-26', 'mediq', 'blucarbon', 'siri', 'sre-copilot'
]
for s in old_slugs:
    for target in [f'cloned_site/work/{s}.html', f'cloned_site/work/{s}.rsc', f'cloned_site/work/{s}']:
        if os.path.isfile(target):
            os.remove(target)
            print(f"Deleted file {target}")
        elif os.path.isdir(target):
            shutil.rmtree(target)
            print(f"Deleted directory {target}")

# 5. Quarantine resume
print("5. Quarantining resume ...")
cv_path = 'cloned_site/anjan-prajapati-cv.pdf'
if os.path.exists(cv_path):
    os.makedirs('quarantine', exist_ok=True)
    shutil.move(cv_path, 'quarantine/tanish-original-cv.pdf')
    print("Quarantined anjan-prajapati-cv.pdf -> quarantine/tanish-original-cv.pdf")

# 6. Global replacement across all HTML, RSC, JSON for identity & education
print("6. Global replacements for official degree, institution, and links ...")
REPLACEMENTS = [
    ("MIT World Peace University, Pune", f"{COLLEGE_OFFICIAL}, Mumbai"),
    ("MIT World Peace University", COLLEGE_OFFICIAL),
    ("MIT-WPU", "engineering"),
    ("Pune, India", "Mumbai, India"),
    ("in Pune,", "in Mumbai,"),
    ("in Pune.", "in Mumbai."),
    ("in Pune", "in Mumbai"),
    ("B.Tech (AI and Data Science)", DEGREE_OFFICIAL),
    ("B.Tech in Artificial Intelligence &amp; Data Science", DEGREE_OFFICIAL),
    ("B.Tech in Artificial Intelligence & Data Science", DEGREE_OFFICIAL),
    ("Bachelor's Degree", DEGREE_OFFICIAL),
    ("Last semester CGPA: 9.04.", "CGPA: 7.7/10."),
    ("2023 – 2029", "2025 – 2029"),
    ("Stark Digital Media Services", "Lenovo"),
    ("https://www.starkdigital.net/", "https://www.lenovo.com/"),
    ("AI intern", "Gen AI and Agentic System Engineering Intern"),
    ("cooked_guitarist", "Anjanp979694"),
    ("https://github.com/cooked_guitarist", "https://github.com/Anjan007-git"),
    ("Anjan-Dev", "Anjan007-git"),
    ("https://github.com/Anjan007-git/outreach-os", "https://github.com/Anjan007-git/OutreachOS"),
    ("https://github.com/Anjan007-git/cloudfile-manager", "https://github.com/Anjan007-git/Cloudfilemanager")
]

for root, dirs, files in os.walk('cloned_site'):
    for f in files:
        if f.endswith(('.html', '.rsc', '.json', '.js', '.xml')):
            fp = os.path.join(root, f)
            with open(fp, 'r', encoding='utf-8', errors='ignore') as file:
                txt = file.read()
            orig = txt
            for o, n in REPLACEMENTS:
                if o in txt:
                    txt = txt.replace(o, n)
            if txt != orig:
                with open(fp, 'w', encoding='utf-8') as file:
                    file.write(txt)
                print(f"Updated identity in {fp}")

# 7. Sync index.html headers (15, 24, 6f, 70, 71, 72)
print("7. Synchronizing index.html text chunk headers ...")
with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    idx_html = f.read()

# Exact measurements for index.html text chunks:
for cid, pat in [('15', r'15:T[0-9a-fA-F]+,'), ('24', r'24:T[0-9a-fA-F]+,'),
                 ('6f', r'6f:T[0-9a-fA-F]+,'), ('70', r'70:T[0-9a-fA-F]+,'),
                 ('71', r'71:T[0-9a-fA-F]+,'), ('72', r'72:T[0-9a-fA-F]+,')]:
    m = re.search(pat, idx_html)
    if m:
        comma_pos = m.end()
        # Find decoded string of next script push
        s_tag = idx_html.find('<script>self.__next_f.push([1,"', comma_pos)
        e_tag = idx_html.find('"])</script>', s_tag)
        raw_c = idx_html[s_tag+len('<script>self.__next_f.push([1,"'):e_tag]
        try:
            decoded = json.loads('"' + raw_c + '"')
            actual_bytes = len(decoded.encode('utf-8'))
            new_hex = hex(actual_bytes)[2:]
            idx_html = idx_html[:m.start()] + f"{cid}:T{new_hex}," + idx_html[m.end():]
            print(f"Synchronized index.html {cid}: T{new_hex} ({actual_bytes} bytes)")
        except Exception as e:
            print(f"Error on {cid}: {e}")

with open('cloned_site/index.html', 'w', encoding='utf-8') as f:
    f.write(idx_html)

# 8. Update sitemap.xml
print("8. Updating sitemap.xml ...")
with open('cloned_site/sitemap.xml', 'r', encoding='utf-8') as f:
    sm = f.read()
for s in old_slugs:
    sm = re.sub(rf'<url>\s*<loc>https://anjanprajapati\.vercel\.app/work/{s}</loc>.*?</url>', '', sm, flags=re.DOTALL)
for p in PROJECTS:
    u = f"https://anjanprajapati.vercel.app/work/{p['slug']}"
    if u not in sm:
        sm = sm.replace('</urlset>', f'  <url>\n    <loc>{u}</loc>\n    <lastmod>2026-11-20</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n</urlset>')

with open('cloned_site/sitemap.xml', 'w', encoding='utf-8') as f:
    f.write(sm)

print("=== MASTER VERIFIED PHASE 1.1 SCRIPT COMPLETE ===")

import json
import re

old_wp = '"workPreview":{"media":{"url":"/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_35_02.png","width":1536,"height":1024,"alt":"The Emergency Core operations dashboard, with incident counts, two active alerts and their AI situation briefs","kind":"image"},"title":"Rapid Crisis Response","accent":"#E8363C"}'
new_wp = '"workPreview":{"media":{"url":"/mockups-projects/mediscan-cover.png","width":1450,"height":1085,"alt":"MediScan medicine analyzer dashboard and pharmaceutical insights","kind":"image"},"title":"MediScan","accent":"#3B82F6"}'

clean_deck_projects = [
    {
        "id": 1,
        "slug": "mediscan",
        "title": "MediScan",
        "tagline": "Web application designed to analyze medicines and provide structured pharmaceutical information.",
        "summary": "A modern web application built to analyze medicines and present users with reliable insights including usage, composition, precautions, and safety guidelines in an accessible interface.",
        "body": None,
        "categories": ["Healthcare Utility", "Web Application"],
        "role": "Frontend & Full Stack Developer",
        "year": 2026,
        "status": "Production Prototype",
        "stack": ["React", "TypeScript", "Vite", "Tailwind CSS", "Shadcn UI", "Supabase"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/mediscan"}],
        "cover": {"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan medicine analyzer dashboard and drug interaction view", "kind": "image"},
        "gallery": [{"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan medicine analyzer dashboard", "kind": "image"}],
        "metrics": [],
        "award": None,
        "accentColor": "#3B82F6",
        "featured": True,
        "published": True,
        "sortOrder": 1,
        "seoTitle": "MediScan — Medicine Analyzer",
        "seoDescription": "MediScan by Anjan Prajapati: Web application designed to analyze medicines and provide structured pharmaceutical information.",
        "updatedAt": "2026-11-20T00:00:00.000Z"
    },
    {
        "id": 2,
        "slug": "outreach-os",
        "title": "Outreach OS",
        "tagline": "Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
        "summary": "A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email campaigns, monitor message status, and assist with copy synthesis.",
        "body": None,
        "categories": ["Automation", "Email Infrastructure"],
        "role": "Full Stack Developer",
        "year": 2026,
        "status": "Active Development",
        "stack": ["React", "TypeScript", "Node.js", "Express", "Vite", "Tailwind CSS", "Gmail API", "Google Gemini AI"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/OutreachOS"}],
        "cover": {"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "Outreach OS campaign pipeline and email automation dashboard", "kind": "image"},
        "gallery": [{"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "Outreach OS campaign view", "kind": "image"}],
        "metrics": [],
        "award": None,
        "accentColor": "#8B5CF6",
        "featured": True,
        "published": True,
        "sortOrder": 2,
        "seoTitle": "Outreach OS — Email Outreach & Automation Platform",
        "seoDescription": "Outreach OS by Anjan Prajapati: Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
        "updatedAt": "2026-11-15T00:00:00.000Z"
    },
    {
        "id": 3,
        "slug": "quelvyn-ai",
        "title": "Quelvyn AI",
        "tagline": "Multi-agent system engineering framework and autonomous task orchestration platform.",
        "summary": "A modular architecture exploring coordinated LLM agents, dynamic memory retrieval, and deterministic tool execution for multi-step task workflows.",
        "body": None,
        "categories": ["Generative AI", "Agentic Systems"],
        "role": "Agentic AI Developer",
        "year": 2026,
        "status": "In Development",
        "stack": ["Python", "Agentic Workflows", "LLM APIs", "FastAPI"],
        "links": [{"label": "GitHub (Private / In Dev)", "url": "https://github.com/Anjan007-git/quelvyn-ai"}],
        "cover": {"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI multi-agent orchestration architecture", "kind": "image"},
        "gallery": [{"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI execution graph view", "kind": "image"}],
        "metrics": [],
        "award": None,
        "accentColor": "#10B981",
        "featured": True,
        "published": True,
        "sortOrder": 3,
        "seoTitle": "Quelvyn AI — Multi-Agent System Framework",
        "seoDescription": "Quelvyn AI by Anjan Prajapati: Multi-agent system engineering framework and autonomous task orchestration platform.",
        "updatedAt": "2026-11-10T00:00:00.000Z"
    },
    {
        "id": 4,
        "slug": "cloudfile-manager",
        "title": "CloudFile Manager",
        "tagline": "Cloud asset storage and file management application with local and cloud uploads.",
        "summary": "A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.",
        "body": None,
        "categories": ["Cloud Storage", "Web Application"],
        "role": "Full Stack Developer",
        "year": 2026,
        "status": "Production Prototype",
        "stack": ["React", "TypeScript", "Node.js", "Express", "Vite", "Firebase", "Firestore", "Google AI Studio"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/Cloudfilemanager"}],
        "cover": {"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager cloud asset explorer and file upload dashboard", "kind": "image"},
        "gallery": [{"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager file upload interface", "kind": "image"}],
        "metrics": [],
        "award": None,
        "accentColor": "#F59E0B",
        "featured": True,
        "published": True,
        "sortOrder": 4,
        "seoTitle": "CloudFile Manager — File Management Service",
        "seoDescription": "CloudFile Manager by Anjan Prajapati: Cloud asset storage and file management application with local and cloud uploads.",
        "updatedAt": "2026-11-05T00:00:00.000Z"
    }
]

index_schema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebPage",
            "@id": "https://anjanprajapati.vercel.app#webpage",
            "url": "https://anjanprajapati.vercel.app",
            "name": "Anjan Prajapati — Full-Stack Engineer & AI Systems Developer",
            "description": "Selected engineering and design work by Anjan Prajapati.",
            "isPartOf": {"@id": "https://anjanprajapati.vercel.app/#website"},
            "about": {"@id": "https://anjanprajapati.vercel.app/#person"},
            "mainEntity": {
                "@type": "ItemList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "MediScan",
                        "description": "Web application designed to analyze medicines and provide structured pharmaceutical information.",
                        "url": "https://anjanprajapati.vercel.app/work/mediscan"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Outreach OS",
                        "description": "Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
                        "url": "https://anjanprajapati.vercel.app/work/outreach-os"
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": "Quelvyn AI",
                        "description": "Multi-agent system engineering framework and autonomous task orchestration platform.",
                        "url": "https://anjanprajapati.vercel.app/work/quelvyn-ai"
                    },
                    {
                        "@type": "ListItem",
                        "position": 4,
                        "name": "CloudFile Manager",
                        "description": "Cloud asset storage and file management application with local and cloud uploads.",
                        "url": "https://anjanprajapati.vercel.app/work/cloudfile-manager"
                    }
                ]
            }
        }
    ]
}

schema_24_str = json.dumps(index_schema, separators=(',', ':'))
schema_24_bytes = schema_24_str.encode('utf-8')
hex_24 = hex(len(schema_24_bytes))[2:]

# Craft reel
craft_items = [
    ("/mockups-projects/mediscan-cover.png", "MediScan medicine analyzer dashboard and pharmaceutical insights"),
    ("/mockups-projects/outreach-cover.png", "Outreach OS email outreach campaign pipeline and Gemini AI automation dashboard"),
    ("/mockups-projects/quelvyn-cover.png", "Quelvyn AI multi-agent orchestration architecture and execution graph"),
    ("/mockups-projects/cloudfile-cover.png", "CloudFile Manager cloud asset explorer and file upload dashboard"),
    ("/mockups-projects/mediscan-cover.png", "MediScan responsive clinical details and medicine safety breakdown"),
    ("/mockups-projects/outreach-cover.png", "Outreach OS campaign dispatch manager and Gmail integration view"),
    ("/mockups-projects/quelvyn-cover.png", "Quelvyn AI agent workflow routing and state persistence interface"),
    ("/mockups-projects/cloudfile-cover.png", "CloudFile Manager secure cloud file storage and metadata inspector"),
    ("/mockups-projects/mediscan-cover.png", "MediScan modern accessible pharmaceutical intelligence application")
]

craft_children = []
for i, (src, alt) in enumerate(craft_items):
    craft_children.append([
        "$",
        "li",
        src,
        {
            "style": {"--i": i},
            "children": [
                "$",
                "$L25",
                None,
                {
                    "src": src,
                    "alt": alt,
                    "fill": True,
                    "sizes": "(min-width: 900px) 34vw, 64vw",
                    "className": "object-cover"
                }
            ]
        }
    ])

with open('scratch/row_2f.txt', 'r', encoding='utf-8') as f:
    l_2f = f.read()

data_2f = json.loads(l_2f[3:].strip())
data_2f[3]['children'][3]['children'][0][3]['children'][1][3]['children'] = craft_children
new_2f_payload = json.dumps(data_2f, separators=(',', ':'))
new_2f_line = "2f:" + new_2f_payload

row_2e_data = ["$", "$L6e", None, {"projects": clean_deck_projects, "total": 4}]
new_2e_payload = json.dumps(row_2e_data, separators=(',', ':'))
new_2e_line = "2e:" + new_2e_payload

print("Prepared all structures for index.")

# 1. Update index.rsc
with open('cloned_site/index.rsc', 'rb') as f:
    rsc_data = f.read()

# Replace workPreview
rsc_data = rsc_data.replace(old_wp.encode('utf-8'), new_wp.encode('utf-8'))

# Replace chunk 24
idx24 = rsc_data.find(b'24:T')
comma24 = rsc_data.find(b',', idx24)
idx9 = rsc_data.find(b'9:[[', comma24)
rsc_data = rsc_data[:idx24] + f"24:T{hex_24},".encode('ascii') + schema_24_bytes + rsc_data[idx9:]

# Remove rows 6f to 72, and replace rows 2e and 2f
# Split by lines
lines = rsc_data.split(b'\n')
idx6f = [i for i, l in enumerate(lines) if l.startswith(b'6f:T')][0]
idx2e = [i for i, l in enumerate(lines) if l.startswith(b'2e:')][0]
idx2f = [i for i, l in enumerate(lines) if l.startswith(b'2f:')][0]

new_lines = lines[:idx6f] + [new_2e_line.encode('utf-8'), new_2f_line.encode('utf-8')] + lines[idx2f+1:]
new_rsc_data = b'\n'.join(new_lines)

with open('cloned_site/index.rsc', 'wb') as f:
    f.write(new_rsc_data)
print("Updated cloned_site/index.rsc")

# 2. Update index.html
with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Replace workPreview
html = html.replace(old_wp.replace('"', '\\"'), new_wp.replace('"', '\\"'))
html = html.replace(old_wp, new_wp)

# Replace head JSON-LD if present
m_head = re.search(r'(<script type="application/ld\+json">)(\{"@context":"https://schema.org","@graph":\[\{"@type":"WebPage".*?\}\]\})(</script>)', html)
if m_head:
    html = html[:m_head.start()] + m_head.group(1) + schema_24_str + m_head.group(3) + html[m_head.end():]
    print("Replaced head JSON-LD in index.html")

# Replace Chunk 24 in script push:
idx24_html = html.find('24:T')
end_24_html = html.find('"])</script><script>self.__next_f.push([1,"9:[[', idx24_html)
escaped_24 = schema_24_str.replace('\\', '\\\\').replace('"', '\\"')
replacement_24 = f'24:T{hex_24},"])</script><script>self.__next_f.push([1,"' + escaped_24
html = html[:idx24_html] + replacement_24 + html[end_24_html:]
print("Replaced chunk 24 in script push")

# Remove rows 6f-72 in script push
idx6f_html = html.find('6f:T50e')
idx2e_html = html.find('2e:[', idx6f_html)
html = html[:idx6f_html] + html[idx2e_html:]
print("Removed 6f-72 script pushes from index.html")

# Replace row 2e in script push
# Find 2e:[\"$\",\"$L6e\",null,{\"projects\": ...
m_2e = re.search(r'2e:\["\\\$","\\\$L6e",null,\{"projects":.*?"total":\d+\}\]', html)
if m_2e:
    escaped_2e = new_2e_payload.replace('\\', '\\\\').replace('"', '\\"')
    html = html[:m_2e.start()] + "2e:" + escaped_2e + html[m_2e.end():]
    print("Replaced row 2e script push")
else:
    print("Could not find row 2e in html script push!")

# Replace row 2f in script push
m_2f = re.search(r'2f:\["\\\$","\\\$L34",null,\{"id":"craft",.*?"style":\{"--n":9\}.*?\}\]', html)
if m_2f:
    escaped_2f = new_2f_payload.replace('\\', '\\\\').replace('"', '\\"')
    html = html[:m_2f.start()] + "2f:" + escaped_2f + html[m_2f.end():]
    print("Replaced row 2f script push")
else:
    print("Could not find row 2f in html script push!")

with open('cloned_site/index.html', 'w', encoding='utf-8', newline='\n') as f:
    f.write(html)
print("Updated cloned_site/index.html script pushes")

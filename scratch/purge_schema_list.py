import re
import json

NEW_PROJECTS_LIST = [
    {
        "@type": "ListItem",
        "position": 1,
        "name": "MediScan",
        "description": "AI-powered medical scan analysis and clinical diagnostic assistance platform.",
        "url": "https://anjanprajapati.vercel.app/work/mediscan"
    },
    {
        "@type": "ListItem",
        "position": 2,
        "name": "Outreach OS",
        "description": "Autonomous outbound campaign orchestration and lead intelligence engine.",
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
        "description": "High-throughput cloud storage and distributed file management service.",
        "url": "https://anjanprajapati.vercel.app/work/cloudfile-manager"
    }
]

items_raw = json.dumps(NEW_PROJECTS_LIST, separators=(',', ':'))
items_esc = json.dumps(items_raw)[1:-1]

for p in ['cloned_site/work.html', 'cloned_site/work/index.html', 'cloned_site/work.rsc']:
    with open(p, 'r', encoding='utf-8') as f:
        c = f.read()

    # match "itemListElement":[{...BluCarbon...}]
    # Replace the full array
    c = re.sub(r'"itemListElement":\[\{"@type":"ListItem",.*?BluCarbon.*?\}\]', f'"itemListElement":{items_raw}', c)
    c = re.sub(r'\\"itemListElement\\":\[\{\\"@type\\":\\"ListItem\\",.*?BluCarbon.*?\}\]', f'\\"itemListElement\\":{items_esc}', c)

    with open(p, 'w', encoding='utf-8') as f:
        f.write(c)
    print(f"Purged schema list in {p}")

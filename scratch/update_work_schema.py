import json
import re

work_schema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "CollectionPage",
            "@id": "https://anjanprajapati.vercel.app/work#webpage",
            "url": "https://anjanprajapati.vercel.app/work",
            "name": "Work — Anjan Prajapati",
            "description": "All work and case studies across full-stack engineering, agentic systems, and cloud infrastructure.",
            "isPartOf": {"@id": "https://anjanprajapati.vercel.app/#website"},
            "about": {"@id": "https://anjanprajapati.vercel.app/#person"},
            "mainEntity": {
                "@type": "ItemList",
                "numberOfItems": 4,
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

schema_str = json.dumps(work_schema, separators=(',', ':'))
schema_bytes = schema_str.encode('utf-8')
hex_len = hex(len(schema_bytes))[2:]
print(f"New Work chunk 14: len={len(schema_bytes)}, hex={hex_len}")

# 1. Update work.rsc
with open('cloned_site/work.rsc', 'rb') as f:
    rsc_data = f.read()

# Find 14:T
m = re.search(rb'14:T[0-9a-fA-F]+,\{"@context".*?\}\]\}(9:\[\[)', rsc_data)
if m:
    old_full = m.group(0)
    next_row = m.group(1) # b'9:[['
    new_chunk = f"14:T{hex_len},".encode('ascii') + schema_bytes + next_row
    rsc_data = rsc_data.replace(old_full, new_chunk)
    with open('cloned_site/work.rsc', 'wb') as f:
        f.write(rsc_data)
    print("Updated cloned_site/work.rsc successfully.")
else:
    print("Could not match chunk 14 in work.rsc!")

# 2. Update work.html and work/index.html
def update_work_html(fpath):
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # In HTML, inside <script> tag:
    # Look for "14:T[0-9a-f]+," and the json string
    # Let's check how 14:T is pushed in work.html
    m = re.search(r'14:T[0-9a-f]+,(\{"@context".*?\}\]\})', html)
    if m:
        old_json = m.group(1)
        old_header_match = re.search(r'14:T[0-9a-f]+,', html)
        old_header = old_header_match.group(0)
        new_header = f"14:T{hex_len},"
        html = html.replace(old_header + old_json, new_header + schema_str)
        with open(fpath, 'w', encoding='utf-8') as f:
            f.write(html)
        print(f"Updated {fpath} successfully.")
    else:
        print(f"Could not match chunk 14 in {fpath}!")

update_work_html('cloned_site/work.html')
update_work_html('cloned_site/work/index.html')

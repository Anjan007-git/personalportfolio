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

def replace_head_jsonld(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()

    # Find <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"CollectionPage" ... </script>
    m = re.search(r'(<script type="application/ld\+json">)(\{"@context":"https://schema.org","@graph":\[\{"@type":"CollectionPage".*?\}\]\})(</script>)', html)
    if m:
        new_tag = m.group(1) + schema_str + m.group(3)
        html = html[:m.start()] + new_tag + html[m.end():]
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(html)
        print(f"Replaced head JSON-LD in {filepath}")
    else:
        print(f"Could not find head JSON-LD in {filepath}")

replace_head_jsonld('cloned_site/work.html')
replace_head_jsonld('cloned_site/work/index.html')

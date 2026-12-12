import json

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
print(f"Target Work chunk 14: bytes={len(schema_bytes)}, hex={hex_len}")

# 1. Update work.rsc
with open('cloned_site/work.rsc', 'rb') as f:
    rsc_data = f.read()

idx14 = rsc_data.find(b'14:T')
comma14 = rsc_data.find(b',', idx14)
idx9 = rsc_data.find(b'9:[', comma14)

new_rsc_data = rsc_data[:idx14] + f"14:T{hex_len},".encode('ascii') + schema_bytes + rsc_data[idx9:]
with open('cloned_site/work.rsc', 'wb') as f:
    f.write(new_rsc_data)
print("Updated cloned_site/work.rsc")

# 2. Update work.html and work/index.html
def update_html(fpath):
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()

    idx14 = html.find('14:T')
    comma14 = html.find(',', idx14)
    # in html, 14:T<hex>,"])</script><script>self.__next_f.push([1,"<escaped_json>"])</script><script>self.__next_f.push([1,"9:[
    target_end = '"])</script><script>self.__next_f.push([1,"9:['
    idx9 = html.find(target_end, comma14)
    if idx9 == -1:
        print(f"ERR: Could not find target_end in {fpath}")
        return

    escaped_json = schema_str.replace('\\', '\\\\').replace('"', '\\"')
    # New string between idx14 and idx9:
    # 14:T<hex>,"])</script><script>self.__next_f.push([1,\"<escaped_json>
    replacement = f'14:T{hex_len},"])</script><script>self.__next_f.push([1,"' + escaped_json
    new_html = html[:idx14] + replacement + html[idx9:]
    with open(fpath, 'w', encoding='utf-8') as f:
        f.write(new_html)
    print(f"Updated {fpath}")

update_html('cloned_site/work.html')
update_html('cloned_site/work/index.html')

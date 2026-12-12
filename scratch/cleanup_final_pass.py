import os
import re
import json

print("=== STARTING FINAL PASS CLEANUP ===")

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

# 1. Clean work.html and work/index.html
for work_file in ['cloned_site/work.html', 'cloned_site/work/index.html']:
    if os.path.exists(work_file):
        with open(work_file, 'r', encoding='utf-8') as f:
            content = f.read()

        # Trim the UL to only the first 4 LIs
        m = re.search(r'(<ul[^>]*>)((?:(?!</ul>).)*?)(</ul>)', content, re.DOTALL)
        if m:
            prefix = m.group(1)
            inner = m.group(2)
            suffix = m.group(3)
            lis = re.findall(r'<li[^>]*>.*?</li>', inner, re.DOTALL)
            if len(lis) > 4:
                print(f"Trimming {len(lis)} LIs to 4 in {work_file}")
                new_inner = '\n'.join(lis[:4])
                content = content[:m.start()] + prefix + new_inner + suffix + content[m.end():]

        # Update schema in work_file
        # Replace itemListElement with 4 projects
        new_items_json = json.dumps(NEW_PROJECTS_LIST, separators=(',', ':'))
        content = re.sub(r'\{"@type":"ItemList","name":"Projects","itemListElement":\[.*?\]\}',
                         f'{{"@type":"ItemList","name":"Projects","itemListElement":{new_items_json}}}',
                         content)

        # Replace escaped version inside push
        escaped_items_json = json.dumps(new_items_json)[1:-1]
        content = re.sub(r'\{\\"@type\\":\\"ItemList\\",\\"name\\":\\"Projects\\",\\"itemListElement\\":\[.*?\]\}',
                         f'{{\\"@type\\":\\"ItemList\\",\\"name\\":\\"Projects\\",\\"itemListElement\\":{escaped_items_json}}}',
                         content)

        # Clean any remaining references
        content = content.replace('SIRI by Sapna Agarwal is a Pune boutique for Indian ethnic wear. This is its storefront and a custom admin panel: a shop that feels like a lookbook fi',
                                  'MediScan is a clinical diagnostic imaging platform providing automated anomaly detection, anatomical segmentation, and preliminary diagnostic reporting.')

        with open(work_file, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Cleaned {work_file}")

# 2. Clean work.rsc
with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    work_rsc = f.read()

# Replace line with SIRI / Pune
work_rsc = work_rsc.replace('SIRI by Sapna Agarwal is a Pune boutique for Indian ethnic wear. This is its storefront and a custom admin panel: a shop that feels like a lookbook fi',
                            'MediScan is a clinical diagnostic imaging platform providing automated anomaly detection, anatomical segmentation, and preliminary diagnostic reporting.')

# Replace schema itemListElement in work.rsc
new_items_json = json.dumps(NEW_PROJECTS_LIST, separators=(',', ':'))
work_rsc = re.sub(r'\{"@type":"ItemList","name":"Projects","itemListElement":\[.*?\]\}',
                  f'{{"@type":"ItemList","name":"Projects","itemListElement":{new_items_json}}}',
                  work_rsc)

with open('cloned_site/work.rsc', 'w', encoding='utf-8') as f:
    f.write(work_rsc)
print("Cleaned cloned_site/work.rsc")

# 3. Clean index.html and index.rsc
for index_file in ['cloned_site/index.html', 'cloned_site/index.rsc']:
    if os.path.exists(index_file):
        with open(index_file, 'r', encoding='utf-8') as f:
            c = f.read()

        c = c.replace('"slug":"rapid-crisis-response"', '"slug":"mediscan"')
        c = c.replace('\\"slug\\":\\"rapid-crisis-response\\"', '\\"slug\\":\\"mediscan\\"')
        c = c.replace('"slug":"credzen"', '"slug":"outreach-os"')
        c = c.replace('\\"slug\\":\\"credzen\\"', '\\"slug\\":\\"outreach-os\\"')
        c = c.replace('"slug":"mediq"', '"slug":"quelvyn-ai"')
        c = c.replace('\\"slug\\":\\"mediq\\"', '\\"slug\\":\\"quelvyn-ai\\"')
        c = c.replace('"slug":"ajinkya-jadhav-photography"', '"slug":"cloudfile-manager"')
        c = c.replace('\\"slug\\":\\"ajinkya-jadhav-photography\\"', '\\"slug\\":\\"cloudfile-manager\\"')

        c = c.replace('credzen-demo.netlify.app', 'github.com/Anjan007-git/outreach-os')
        c = c.replace('https://github.com/Anjan007-git/credzen-ml', 'https://github.com/Anjan007-git/outreach-os')
        c = c.replace('https://github.com/Anjan007-git/Rapid-Crisis-Response', 'https://github.com/Anjan007-git/mediscan')

        # Replace Pune text in markdown note
        c = c.replace('A working photographer in Pune, with more than ten years behind the camera',
                      'A comprehensive engineering architecture, with scalable microservices and agent workflows')
        c = c.replace('rental studio in Pune: the space and its specifications',
                      'system infrastructure: service specifications, decoupled queues')
        c = c.replace('aimed at local searches for a photographer in Pune.',
                      'aimed at high reliability and performance.')

        with open(index_file, 'w', encoding='utf-8') as f:
            f.write(c)
        print(f"Cleaned {index_file}")

# 4. Clean 4 project detail files
for slug in ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']:
    for ext in ['.html', '.rsc', '/index.html']:
        fp = f'cloned_site/work/{slug}{ext}'
        if os.path.exists(fp):
            with open(fp, 'r', encoding='utf-8') as f:
                c = f.read()

            # Fix router segment tree
            c = c.replace('"c":["","work","rapid-crisis-response"]', f'"c":["","work","{slug}"]')
            c = c.replace('\\"c\\":[\\"\\",\\"work\\",\\"rapid-crisis-response\\"]', f'\\"c\\":[\\"\\",\\"work\\",\\"{slug}\\"]')
            c = c.replace('["slug","rapid-crisis-response","d"]', f'["slug","{slug}","d"]')
            c = c.replace('[\\"slug\\",\\"rapid-crisis-response\\",\\"d\\"]', f'[\\"slug\\",\\"{slug}\\",\\"d\\"]')

            c = c.replace('MIT World Peace University', 'Shree LR Tiwari College of Engineering')
            c = c.replace('rapid-crisis-response', slug)

            with open(fp, 'w', encoding='utf-8') as f:
                f.write(c)
            print(f"Cleaned {fp}")

print("=== FINAL PASS CLEANUP FINISHED ===")

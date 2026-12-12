import json
import re
import os

with open('scratch/update_all_case_studies.py', 'r') as f:
    code = f.read()

import sys
sys.path.append('scratch')
import update_all_case_studies as data

old_problem = "In most hotels an emergency starts with a walkie-talkie. Someone hits a panic button, someone else radios a room number, and the right people with the right skills may or may not be listening. The minutes lost in that hand-off are the ones that matter."
old_approach_1 = "Treat the alert as the start of a plan, not just a notification. When an alert arrives, Gemini reads the incident and writes a two-to-three sentence situation brief along with an action checklist tailored to the emergency type. Tasks are then assigned to staff who are available nearby, so every action has an owner before anyone reaches the scene. The target is under three seconds from button press to a briefed team."
old_approach_2 = "If nobody acknowledges within 90 seconds, Gemini writes an escalation message and the duty manager is alerted automatically. Each resolved incident feeds an analytics pass in Vertex AI that surfaces hotspots and peak-risk times from the last 30 days."
old_chart = 'flowchart LR\\n  P[Panic panel] --> A[FastAPI]\\n  W[Guest web trigger] --> A\\n  A --> F[(Firestore)]\\n  A --> G[Gemini]\\n  G --> A\\n  A --> T[Task allocation]\\n  T --> N[Push notifications]\\n  A <--> D[Live dashboard]\\n  F --> V[Vertex AI insights]'
old_outcome_rsc = '["Selected as a ",["$","strong","strong-0",{"className":"font-medium","children":"Top 100"}]," project in the Google Solution Challenge 2026. Built as a team; this case study covers the coordination pipeline, the AI brief and the dashboard."]'
old_outcome_html = 'Selected as a <strong class="font-medium">Top 100</strong> project in the Google Solution Challenge 2026. Built as a team; this case study covers the coordination pipeline, the AI brief and the dashboard.'
old_categories = "AI/ML · Hardware · Hackathon · Open source"
old_categories_escaped = "AI/ML &middot; Hardware &middot; Hackathon &middot; Open source"

def transform_case_study(slug):
    meta = data.case_studies_meta[slug]
    print(f"\n================ Transforming {slug} ================")

    # 1. Update RSC
    rsc_path = f"cloned_site/work/{slug}.rsc"
    with open(rsc_path, 'rb') as f:
        rsc_data = f.read()

    # Update Chunk 24 schema
    idx24 = rsc_data.find(b'24:T')
    comma24 = rsc_data.find(b',', idx24)
    idx9 = rsc_data.find(b'9:[[', comma24)
    old_schema_bytes = rsc_data[comma24+1:idx9]
    schema = json.loads(old_schema_bytes.decode('utf-8'))

    for item in schema['@graph']:
        if item['@type'] == 'WebPage':
            item['name'] = f"{meta['title']} — Anjan Prajapati"
            item['description'] = meta['description']
            item['url'] = f"https://anjanprajapati.vercel.app/work/{slug}"
            item['@id'] = f"https://anjanprajapati.vercel.app/work/{slug}#webpage"
        elif item['@type'] == 'SoftwareSourceCode':
            item['name'] = meta['title']
            item['headline'] = meta['tagline']
            item['description'] = meta['description']
            item['keywords'] = ", ".join(meta['stack']) + ", " + meta['categories_str'].replace(' · ', ', ')
            item['genre'] = meta['categories_str'].replace(' · ', ', ')
            item['creativeWorkStatus'] = meta['status']
            item['award'] = meta['badge']
            item['codeRepository'] = meta['github']
            item['sameAs'] = [meta['github']]
            item['url'] = f"https://anjanprajapati.vercel.app/work/{slug}"
            item['@id'] = f"https://anjanprajapati.vercel.app/work/{slug}#project"
            item['image'] = [f"https://anjanprajapati.vercel.app{meta['cover']}"]

    new_schema_str = json.dumps(schema, separators=(',', ':'))
    new_schema_bytes = new_schema_str.encode('utf-8')
    new_hex_24 = hex(len(new_schema_bytes))[2:]

    rsc_data = rsc_data[:idx24] + f"24:T{new_hex_24},".encode('ascii') + new_schema_bytes + rsc_data[idx9:]

    # Text replacements in RSC
    rsc_str = rsc_data.decode('utf-8')
    rsc_str = rsc_str.replace(old_problem, meta['problem'])
    rsc_str = rsc_str.replace(old_approach_1, meta['approach_1'])
    rsc_str = rsc_str.replace(old_approach_2, meta['approach_2'])
    rsc_str = rsc_str.replace(old_chart, meta['architecture_chart'])
    rsc_str = rsc_str.replace(old_outcome_rsc, json.dumps(meta['outcome']))
    rsc_str = rsc_str.replace(old_categories, meta['categories_str'])
    rsc_str = rsc_str.replace('"MediScan Core"', json.dumps(meta['badge']))
    rsc_str = rsc_str.replace('Design and engineering', meta['role'])

    # Mockups in RSC
    rsc_str = rsc_str.replace('/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_35_02.png', meta['cover'])
    rsc_str = rsc_str.replace('/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_35_15.png', meta['cover'])
    rsc_str = rsc_str.replace('/mockups-projects/new/previsv2.png', meta['cover'])
    rsc_str = rsc_str.replace('The Emergency Core operations dashboard, with incident counts, two active alerts and their AI situation briefs', f"{meta['title']} dashboard and overview")
    rsc_str = rsc_str.replace('A hand holding a phone showing the quick-trigger screen, with medical, fire, security and other buttons', f"{meta['title']} responsive interface")
    rsc_str = rsc_str.replace('The Emergency Core panic device from the front, side, back and base, with its five buttons labelled', f"{meta['title']} architecture and components")

    # Next project in RSC
    rsc_str = rsc_str.replace('/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_28_16.png', meta['next']['cover'])
    rsc_str = rsc_str.replace('The OutreachOS landing page on a desktop monitor, with a phone showing a credit score of 730', meta['next']['alt'])

    with open(rsc_path, 'wb') as f:
        f.write(rsc_str.encode('utf-8'))
    print(f"Updated {rsc_path}")

    # 2. Update HTML files
    for html_path in [f"cloned_site/work/{slug}.html", f"cloned_site/work/{slug}/index.html"]:
        if not os.path.exists(html_path):
            continue
        with open(html_path, 'r', encoding='utf-8') as f:
            html = f.read()

        # Update Chunk 24 in script push
        idx24_h = html.find('24:T')
        end_24_h = html.find('"])</script><script>self.__next_f.push([1,"9:[[', idx24_h)
        if idx24_h != -1 and end_24_h != -1:
            escaped_schema = new_schema_str.replace('\\', '\\\\').replace('"', '\\"')
            replacement = f'24:T{new_hex_24},"])</script><script>self.__next_f.push([1,"' + escaped_schema
            html = html[:idx24_h] + replacement + html[end_24_h:]

        # Replace in HTML
        html = html.replace(old_problem, meta['problem'])
        html = html.replace(old_approach_1, meta['approach_1'])
        html = html.replace(old_approach_2, meta['approach_2'])
        html = html.replace(old_chart, meta['architecture_chart'])
        html = html.replace(old_outcome_rsc, json.dumps(meta['outcome']))
        html = html.replace(old_outcome_html, meta['outcome'])
        html = html.replace(old_categories, meta['categories_str'])
        html = html.replace(old_categories_escaped, meta['categories_str'])
        html = html.replace('MediScan Core', meta['badge'])
        html = html.replace('Design and engineering', meta['role'])

        # Mockups
        html = html.replace('%2Fmockups-projects%2Fnew%2FChatGPT%2520Image%252011%2520Oct%25202026%252C%252018_35_02.png', meta['cover'].replace('/', '%2F'))
        html = html.replace('/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_35_02.png', meta['cover'])
        html = html.replace('%2Fmockups-projects%2Fnew%2FChatGPT%2520Image%252011%2520Oct%25202026%252C%252018_35_15.png', meta['cover'].replace('/', '%2F'))
        html = html.replace('/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_35_15.png', meta['cover'])
        html = html.replace('%2Fmockups-projects%2Fnew%2Fprevisv2.png', meta['cover'].replace('/', '%2F'))
        html = html.replace('/mockups-projects/new/previsv2.png', meta['cover'])
        html = html.replace('The Emergency Core operations dashboard, with incident counts, two active alerts and their AI situation briefs', f"{meta['title']} dashboard and overview")
        html = html.replace('A hand holding a phone showing the quick-trigger screen, with medical, fire, security and other buttons', f"{meta['title']} responsive interface")
        html = html.replace('The Emergency Core panic device from the front, side, back and base, with its five buttons labelled', f"{meta['title']} architecture and components")

        html = html.replace('%2Fmockups-projects%2Fnew%2FChatGPT%2520Image%252011%2520Oct%25202026%252C%252018_28_16.png', meta['next']['cover'].replace('/', '%2F'))
        html = html.replace('/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_28_16.png', meta['next']['cover'])
        html = html.replace('The OutreachOS landing page on a desktop monitor, with a phone showing a credit score of 730', meta['next']['alt'])

        with open(html_path, 'w', encoding='utf-8', newline='\n') as f:
            f.write(html)
        print(f"Updated {html_path}")

for slug in ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']:
    transform_case_study(slug)

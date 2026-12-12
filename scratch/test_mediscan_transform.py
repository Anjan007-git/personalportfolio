import re
import json

with open('scratch/update_all_case_studies.py', 'r') as f:
    code = f.read()

import sys
sys.path.append('scratch')
import update_all_case_studies as data

meta = data.case_studies_meta['mediscan']

with open('cloned_site/work/mediscan.rsc', 'rb') as f:
    rsc_data = f.read()

# Let's inspect Chunk 24
idx24 = rsc_data.find(b'24:T')
comma24 = rsc_data.find(b',', idx24)
idx9 = rsc_data.find(b'9:[[', comma24)
old_schema_bytes = rsc_data[comma24+1:idx9]
old_schema = json.loads(old_schema_bytes.decode('utf-8'))

# Update schema
graph = old_schema['@graph']
for item in graph:
    if item['@type'] == 'WebPage':
        item['name'] = f"{meta['title']} — Anjan Prajapati"
        item['description'] = meta['description']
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
        item['image'] = [f"https://anjanprajapati.vercel.app{meta['cover']}"]

new_schema_str = json.dumps(old_schema, separators=(',', ':'))
new_schema_bytes = new_schema_str.encode('utf-8')
hex_24 = hex(len(new_schema_bytes))[2:]
print(f"Mediscan new schema 24: bytes={len(new_schema_bytes)}, hex={hex_24}")

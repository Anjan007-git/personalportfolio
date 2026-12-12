import json
import re

with open('cloned_site/next_image_map.json', 'r', encoding='utf-8') as f:
    img_map = json.load(f)

for k, v in img_map.items():
    if 'portrait' in k.lower() or 'anjan' in k.lower() or 'c4a95cbb' in k.lower():
        print(f"Map: {k} -> {v}")

with open('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js', 'r', encoding='utf-8') as f:
    layout = f.read()

for match in re.finditer(r'.{0,100}(?:c4a95cbb|Anjan_Prajapati|portrait).{0,100}', layout, re.IGNORECASE):
    print("Layout match:", match.group(0))

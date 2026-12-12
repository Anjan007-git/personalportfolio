with open('cloned_site/_next/static/chunks/app/(site)/page-a70c53c5b2724510.js', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = re.findall(r'(\d+):\s*\(e,t,r\)=>\{[^}]*static/media', c)
print("Media module IDs in page-a70c53c5b2724510.js:", matches)

imgs = re.findall(r'(/_next/static/media/[^"\']+)', c)
print("Direct media paths:", set(imgs))

# Check for hover or image
for match in re.finditer(r'.{0,60}(?:hover|mouseEnter|onPointerEnter).{0,60}', c):
    print("Hover match:", match.group(0))

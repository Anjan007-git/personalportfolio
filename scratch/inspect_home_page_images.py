with open('cloned_site/_next/static/chunks/app/(site)/page-681802aca63f1a1c.js', 'r', encoding='utf-8') as f:
    c = f.read()

import re
# Check image imports in home page
# r(id)
matches = re.findall(r'(\d+):\s*\(e,t,r\)=>\{[^}]*static/media', c)
print("Media module IDs in page-681802aca63f1a1c.js:", matches)

# Check all references to .png, .jpg, .webp
imgs = re.findall(r'(/_next/static/media/[^"\']+)', c)
print("Direct media paths:", set(imgs))

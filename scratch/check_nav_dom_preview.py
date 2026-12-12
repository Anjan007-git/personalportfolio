with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
# check nav-work or work preview in DOM
for m in re.finditer(r'<[^>]+(?:ChatGPT|Rapid Crisis|mediscan)[^>]+>', html, re.IGNORECASE):
    print(m.group(0)[:150])

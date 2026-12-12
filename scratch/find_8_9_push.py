with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pushes = re.findall(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', c)
print(f"Total pushes in index.html: {len(pushes)}")
for i, p in enumerate(pushes):
    if p.startswith(('8:', '9:')):
        print(f"Push {i} starts with {p[:20]}")

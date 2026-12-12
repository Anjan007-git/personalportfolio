with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

import re
matches = re.findall(r'/mockups-projects/[^"]+', rsc)
print("Unique mockup projects in index.rsc:")
for m in sorted(set(matches)):
    print(" ", m)

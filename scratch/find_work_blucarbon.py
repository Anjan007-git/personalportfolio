with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = [m.start() for m in re.finditer(r'blucarbon', c)]
print("blucarbon matches:", len(matches))
for p in matches:
    print(c[max(0, p-80):min(len(c), p+100)])
    print("=" * 40)

with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = [m.start() for m in re.finditer(r'credzen', c)]
for i, p in enumerate(matches):
    print(f"--- Occurrence {i} at {p} ---")
    print(c[max(0, p-100):min(len(c), p+300)])

with open('cloned_site/work/mediscan.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

import re
for term in ['panic device', 'hotel', 'Top 100']:
    for m in re.finditer(re.escape(term), c, re.IGNORECASE):
        start = max(0, m.start() - 50)
        end = min(len(c), m.end() + 70)
        print(f"\nMatch for '{term}' at {m.start()}:")
        print(c[start:end])

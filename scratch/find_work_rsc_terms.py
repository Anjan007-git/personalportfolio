with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = [m.start() for m in re.finditer(r'mediq|credzen|rapid-crisis-response', c, re.IGNORECASE)]
print(f"Matches in work.rsc: {len(matches)}")
for p in matches:
    print(c[max(0, p-60):min(len(c), p+100)])
    print("-" * 40)

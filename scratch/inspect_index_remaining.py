with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = [m.start() for m in re.finditer(r'credzen|rapid-crisis-response', c)]
print(f"Remaining in index.html: {len(matches)}")
for p in matches:
    print(c[max(0, p-60):min(len(c), p+120)])
    print("-" * 40)

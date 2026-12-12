with open('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = [m.start() for m in re.finditer(r'createFromFetch', c)]
print(f"createFromFetch occurrences in 1255: {len(matches)}")
for p in matches:
    print(c[max(0, p-100):min(len(c), p+200)])
    print("-" * 50)

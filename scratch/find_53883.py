with open('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pos = [m.start() for m in re.finditer(r'53883', c)]
print("53883 occurrences:", pos)
for p in pos:
    print(c[max(0, p-100):min(len(c), p+300)])

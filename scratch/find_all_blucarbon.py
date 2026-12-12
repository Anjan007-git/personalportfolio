with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = [m.start() for m in re.finditer(r'BluCarbon', c)]
print(f"BluCarbon in work.html: {len(matches)}")
for p in matches:
    print(c[max(0, p-100):min(len(c), p+150)])
    print("-" * 50)

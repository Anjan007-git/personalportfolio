with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = re.findall(r'.{0,50}(?:pune|mit-wpu|stark|tanish|bhavsar|cooked).{0,50}', c, re.IGNORECASE)
print(f"Matches in index.html: {len(matches)}")
for m in matches:
    print('  ', m.strip().replace('\n', ' '))

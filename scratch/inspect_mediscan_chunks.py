with open('cloned_site/work/mediscan.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = list(re.finditer(r'([0-9a-fA-F]+):T([0-9a-fA-F]+),', c))
print(f"Matches in mediscan.html: {len(matches)}")
for m in matches:
    print(m.group(0))

with open('cloned_site/work/rapid-crisis-response.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = list(re.finditer(r'([0-9a-fA-F]+):T([0-9a-fA-F]+),', c))
print(f"Matches in rapid-crisis-response.html: {len(matches)}")
for m in matches:
    pos = m.end()
    print(m.group(0))
    print(c[pos:pos+150])
    print("-" * 30)

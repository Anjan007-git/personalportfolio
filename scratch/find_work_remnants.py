with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

import re
for term in ['ignisia', 'ajinkya', 'fifa', 'siri']:
    for m in re.finditer(re.escape(term), rsc, re.IGNORECASE):
        start = max(0, m.start() - 40)
        end = min(len(rsc), m.end() + 60)
        print(f"In work.rsc ({term}): {rsc[start:end]}")

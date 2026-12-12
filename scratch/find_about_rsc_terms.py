with open('cloned_site/about.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

import re
terms = ['rapid crisis response', 'credzen', 'ignisia', 'ajinkya', 'fifa world cup', 'B.Tech', 'World Peace']
for t in terms:
    for m in re.finditer(re.escape(t), rsc, re.IGNORECASE):
        start = max(0, m.start() - 60)
        end = min(len(rsc), m.end() + 100)
        print(f"\nMatch for '{t}' at {m.start()}:")
        print(rsc[start:end])

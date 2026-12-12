with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

import re
m = re.search(r'\{"slug":"rapid-crisis-response".*?\}', c)
if m:
    print(m.group(0)[:1000])

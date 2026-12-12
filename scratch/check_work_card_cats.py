with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
m = re.findall(r'<p class="text-meta mb-3 text-muted">.*?</p>', html)
for p in m:
    print(p)

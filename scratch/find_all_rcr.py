with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
for m in re.finditer(r'Rapid Crisis Response', html):
    idx = m.start()
    print(f"Occurrence at {idx}:")
    print(repr(html[max(0, idx-100):idx+150]))

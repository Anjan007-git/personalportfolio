with open('cloned_site/about.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
m = re.search(r'.{0,50}Rapid Crisis Response.{0,80}', html)
if m:
    print("Found in about.html at", m.start(), ":", m.group(0))

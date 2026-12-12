with open('cloned_site/contact.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
for m in re.finditer(r'.{0,50}rapid crisis response.{0,50}', html, re.IGNORECASE):
    print(m.group(0))

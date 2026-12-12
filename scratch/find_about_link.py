with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
# check data-cursor, data-hover, img tags, or link to about
for m in re.finditer(r'<a[^>]*href=["\']/about["\'][^>]*>.*?</a>', c, re.DOTALL):
    print("About link:", m.group(0))

for m in re.finditer(r'data-cursor[^\s>]*', c):
    print("Cursor attr:", m.group(0))

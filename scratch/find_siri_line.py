import re

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

for i, line in enumerate(rsc.split('\n')):
    if 'siri-cover.jpg' in line:
        print(f"index.rsc line {i}: {line[:300]}")

with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

for m in re.finditer(r'<[^>]*siri-cover\.jpg[^>]*>', html):
    print(f"index.html tag: {m.group(0)}")

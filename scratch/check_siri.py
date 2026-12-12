import re

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

for m in re.finditer(r'.{0,30}siri.{0,30}', rsc, re.IGNORECASE):
    print(m.group(0))

import os
import re

with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

matches = re.findall(r'(/_next/static/media/[^"\'\s>]+)', c)
print('Index media matches:')
for m in sorted(set(matches)):
    print(' ', m)

print('\nCheck Anjan_Prajapati.png in index.html:')
print('Anjan_Prajapati.png' in c)
print('Blue Rim Light Portrait' in c)

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

print('\nCheck in index.rsc:')
print('Anjan_Prajapati.png' in rsc)
print('Blue Rim Light Portrait' in rsc)

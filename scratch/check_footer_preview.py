with open('cloned_site/contact.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

import re
m = re.search(r'.{0,100}Rapid Crisis Response.{0,100}', rsc)
if m:
    print("In contact.rsc:", m.group(0))

with open('cloned_site/about.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

m = re.search(r'.{0,100}Rapid Crisis Response.{0,100}', rsc)
if m:
    print("In about.rsc:", m.group(0))

with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

m = re.search(r'.{0,100}Rapid Crisis Response.{0,100}', rsc)
if m:
    print("In work.rsc:", m.group(0))
else:
    print("work.rsc does NOT have Rapid Crisis Response")

with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pos = c.find('"slug":"rapid-crisis-response"')
print("Pos:", pos)
if pos != -1:
    print(c[pos-50:pos+300])

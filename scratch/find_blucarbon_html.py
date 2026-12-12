with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pos = c.find('BluCarbon')
print("BluCarbon pos:", pos)
if pos != -1:
    print(c[pos-300:pos+300])

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

import re
m = re.search(r'6e:\["([^"]+)",\["([^"]+)","([^"]+)"\],"([^"]+)"\]', rsc)
if m:
    print("Module 6e:", m.groups())
else:
    for l in rsc.split('\n'):
        if l.startswith('6e:'):
            print("6e:", l)

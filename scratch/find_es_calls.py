with open('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pos = c.find('function es(e,t,r)')
print("Function definition pos:", pos)
# search where es is called
calls = [m.start() for m in re.finditer(r'\bes\(', c)]
print("Calls to es:", calls)
for p in calls:
    print("Call context:", c[max(0, p-100):min(len(c), p+150)])

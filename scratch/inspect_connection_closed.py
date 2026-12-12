with open('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pos = c.find('Connection closed')
print("Position:", pos)
if pos != -1:
    print(c[max(0, pos-200):min(len(c), pos+400)])

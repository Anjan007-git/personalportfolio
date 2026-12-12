with open('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pos = c.find('function F(e,t)')
if pos == -1:
    pos = c.find('function F(')
print("Position of F:", pos)
if pos != -1:
    print(c[pos:pos+600])

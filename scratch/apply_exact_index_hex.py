with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re

replacements = [
    (r'15:T[0-9a-fA-F]+,', '15:T913,'),
    (r'24:T[0-9a-fA-F]+,', '24:T63b,'),
    (r'6f:T[0-9a-fA-F]+,', '6f:T514,'),
    (r'70:T[0-9a-fA-F]+,', '70:Td30,'),
    (r'71:T[0-9a-fA-F]+,', '71:T8e4,'),
    (r'72:T[0-9a-fA-F]+,', '72:T97f,')
]

for pat, rep in replacements:
    html = re.sub(pat, rep, html)
    print(f"Applied {rep}")

with open('cloned_site/index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Updated index.html with exact hex lengths.")

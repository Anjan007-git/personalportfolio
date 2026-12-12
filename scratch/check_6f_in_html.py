with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
for r in ['6f', '70', '71', '72']:
    m = re.findall(rf'"{r}:T[0-9a-f]+', html)
    print(f"Row {r} in index.html:", m)

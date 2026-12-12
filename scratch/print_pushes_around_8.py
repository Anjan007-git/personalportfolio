with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pushes = re.findall(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', c)

for i in range(5, 12):
    print(f"=== Push {i} ===")
    print(pushes[i][:120])

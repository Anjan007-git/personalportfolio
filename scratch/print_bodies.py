with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

import re
for r in ['6f', '70', '71', '72']:
    m = re.search(rf'{r}:T([0-9a-f]+),(.*)', rsc)
    if m:
        byte_len = int(m.group(1), 16)
        content = m.group(2)[:byte_len]
        print(f"=== {r} (length {byte_len}) ===")
        print(content[:200])

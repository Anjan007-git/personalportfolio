with open('cloned_site/work/mediscan.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

import re
m = re.search(r'24:T([0-9a-f]+),(.*)', c)
if m:
    hex_len = m.group(1)
    byte_len = int(hex_len, 16)
    content = m.group(2)[:byte_len]
    print(f"Mediscan 24:T len={byte_len}, hex={hex_len}")
    import json
    data = json.loads(content)
    print("Schema keys:", list(data.keys()))
    graph = data['@graph']
    for item in graph:
        print(f"  Type: {item['@type']}, Name: {item.get('name')}")

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

import re
m = re.search(r'24:T([0-9a-f]+),(.*)', c)
if m:
    hex_len = m.group(1)
    byte_len = int(hex_len, 16)
    print(f"Chunk 24 hex_len={hex_len} (bytes={byte_len})")
    content = m.group(2)[:byte_len]
    print("Content starts:", content[:150])
    print("Content ends:", content[-150:])
    # check old terms
    for term in ['rapid-crisis', 'credzen', 'mediq', 'ignisia', 'ajinkya', 'fifa', 'blucarbon', 'sre', 'siri', 'awesome']:
        if term in content:
            print(f"  found '{term}' in chunk 24")

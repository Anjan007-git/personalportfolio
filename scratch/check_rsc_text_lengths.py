with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

import re
matches = re.findall(r'(\w+):T([0-9a-fA-F]+),', rsc)
print("Text chunks in index.rsc:")
for chunk_id, hex_len in matches:
    dec_len = int(hex_len, 16)
    print(f"  Chunk {chunk_id}: hex {hex_len} = {dec_len} bytes")

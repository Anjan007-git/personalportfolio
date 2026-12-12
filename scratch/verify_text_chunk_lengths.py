with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

import re

# Find all :T<hex>, occurrences
pos = 0
matches = list(re.finditer(r'(\b[0-9a-fA-F]+):T([0-9a-fA-F]+),', c))
for i, m in enumerate(matches):
    cid = m.group(1)
    hex_len = m.group(2)
    expected_bytes = int(hex_len, 16)
    
    start_content = m.end()
    # Content goes until the next chunk header, e.g. \n<id>: or similar
    if i + 1 < len(matches):
        next_start = matches[i+1].start()
        # Find newline before next match
        slice_content = c[start_content:next_start]
        # In RSC, each chunk usually ends with a newline before the next chunk id:
        # Let's find the last newline before next_start that is followed by [0-9a-fA-F]+:
        actual_bytes = len(slice_content.encode('utf-8'))
        print(f"Chunk {cid}: expected {expected_bytes} bytes (hex {hex_len}), slice has {actual_bytes} bytes. Difference: {actual_bytes - expected_bytes}")

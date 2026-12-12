with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pos_24 = c.find('24:T')
comma_idx = c.find(',', pos_24)
m = re.search(r'\n([0-9a-fA-F]+):', c[comma_idx+1:])
if m:
    next_id = m.group(1)
    end_24 = comma_idx + 1 + m.start()
    content_24 = c[comma_idx+1:end_24]
    byte_len = len(content_24.encode('utf-8'))
    print(f"Content 24: actual UTF-8 byte length = {byte_len} (hex {hex(byte_len)[2:]})")
    print("Start:", content_24[:100])
    print("End:", content_24[-100:])
    print(f"Followed by chunk {next_id}")

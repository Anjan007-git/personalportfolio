with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
import json

for cid in ['6f', '70', '71', '72']:
    m = re.search(rf'{cid}:T([0-9a-fA-F]+),', html)
    if m:
        old_hex = m.group(1)
        pos = m.end()
        end_script = html.find('"])</script>', pos)
        raw_c = html[pos:end_script]
        # decoded string
        decoded = json.loads('"' + raw_c + '"')
        actual_bytes = len(decoded.encode('utf-8'))
        print(f"Chunk {cid}: old_hex={old_hex} ({int(old_hex, 16)}), actual decoded bytes={actual_bytes} (hex {hex(actual_bytes)[2:]})")

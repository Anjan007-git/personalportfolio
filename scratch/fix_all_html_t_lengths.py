with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
import json

# Find every :T<hex>,
pattern = re.compile(r'([0-9a-fA-F]+):T([0-9a-fA-F]+),')

for m in pattern.finditer(html):
    cid = m.group(1)
    old_hex = m.group(2)
    pos = m.end()
    
    # In index.html, either the content follows immediately in the same push or in the next push
    # Let's check if the push closes right after the comma:
    # e.g. '15:T8f9,"])</script>'
    if html[pos:pos+13] == '"])</script>':
        # Content is inside the next script push
        next_script = html.find('<script>self.__next_f.push([1,"', pos)
        c_start = next_script + len('<script>self.__next_f.push([1,"')
        c_end = html.find('"])</script>', c_start)
        raw_c = html[c_start:c_end]
        decoded = json.loads('"' + raw_c + '"')
        actual_len = len(decoded.encode('utf-8'))
        new_hex = hex(actual_len)[2:]
        print(f"Split chunk {cid}: old_hex={old_hex} ({int(old_hex, 16)}), actual_len={actual_len} (hex {new_hex})")
        if old_hex != new_hex:
            html = html.replace(f"{cid}:T{old_hex},", f"{cid}:T{new_hex},")
    else:
        # Content is inline in the same push up to \n or end of push
        # e.g. 6f:T508,## Problem...
        end_push = html.find('"])</script>', pos)
        raw_c = html[pos:end_push]
        # if there are newlines before another chunk, find boundary
        decoded = json.loads('"' + raw_c + '"')
        # check if it ends with \n
        actual_len = len(decoded.encode('utf-8'))
        new_hex = hex(actual_len)[2:]
        print(f"Inline chunk {cid}: old_hex={old_hex} ({int(old_hex, 16)}), actual_len={actual_len} (hex {new_hex})")
        if old_hex != new_hex:
            html = html.replace(f"{cid}:T{old_hex},", f"{cid}:T{new_hex},")

with open('cloned_site/index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Updated all T<hex>, lengths in index.html.")

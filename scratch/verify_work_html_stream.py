import json
import re

with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

decoded = [json.loads(p.group(1).strip()) for p in re.finditer(r'self\.__next_f\.push\(\[1,(.*?)\]\)', html, re.DOTALL)]
full = ''.join(decoded)
data = full.encode('utf-8')

print("Checking work.html decoded stream:")
matches = list(re.finditer(rb'(\d+[a-f0-9]*):T([0-9a-fA-F]+),', data))
for m in matches:
    rid = m.group(1).decode('ascii')
    current_hex = m.group(2).decode('ascii')
    start = m.end()
    next_row_match = re.search(rb'(\d+[a-f0-9]*):(\[|"|I|H|T)', data[start:])
    if next_row_match:
        exact_distance = next_row_match.start()
        next_row_id = next_row_match.group(1).decode('ascii')
        next_row_tag = next_row_match.group(2).decode('ascii')
        diff = exact_distance - int(current_hex, 16)
        print(f"Row {rid}: current={current_hex} ({int(current_hex,16)}), real={exact_distance} (0x{exact_distance:x}), diff={diff}, next={next_row_id}:{next_row_tag}")

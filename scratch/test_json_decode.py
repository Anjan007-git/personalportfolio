with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
import json

pushes = re.findall(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', c)

for idx in [5, 11]:
    p = pushes[idx]
    line = p
    colon_idx = line.find(':')
    chunk_id = line[:colon_idx]
    chunk_payload = line[colon_idx+1:]
    print(f"Decoding chunk {chunk_id}:")
    try:
        # replace escaped quotes
        decoded_str = json.loads('"' + chunk_payload + '"')
        parsed = json.loads(decoded_str)
        print("  JSON parsed successfully!")
    except Exception as e:
        print(f"  JSON parsing error: {e}")

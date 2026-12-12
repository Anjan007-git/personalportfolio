import json
import re

with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Let's decode all pushes
decoded = []
for p in re.finditer(r'self\.__next_f\.push\(\[1,(.*?)\]\)', html, re.DOTALL):
    arg = p.group(1).strip()
    try:
        val = json.loads(arg)
        decoded.append((p.start(), val))
    except Exception as e:
        print('JSON error:', e)

# Now let's trace row IDs in the stream
full_stream = ''.join(d[1] for d in decoded)
print(f"Total stream chars: {len(full_stream)}")

# Let's find every occurrence of row_id 0!
# A row starting with "0:" (or "\n0:")
for m in re.finditer(r'(^|\n)0:([^\n]+)', full_stream):
    print(f"Found '0:' at {m.start()}: {m.group(0)[:80]}")

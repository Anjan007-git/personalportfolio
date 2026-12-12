import json
import re
from parse_flight import simulate_rsc_parser

with open('cloned_site/about.html', 'r', encoding='utf-8') as f:
    html = f.read()

decoded_chunks = []
for p in re.finditer(r'self\.__next_f\.push\(\[1,(.*?)\]\)', html, re.DOTALL):
    arg = p.group(1).strip()
    try:
        val = json.loads(arg)
        decoded_chunks.append(val)
    except Exception as e:
        print('JSON error:', e)

full_stream = ''.join(decoded_chunks)
stream_bytes = full_stream.encode('utf-8')

ok, rows = simulate_rsc_parser(stream_bytes)
print(f"simulate_rsc_parser on about.html: ok={ok}, rows={len(rows)}")

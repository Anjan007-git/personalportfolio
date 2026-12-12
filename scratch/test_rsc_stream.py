import json
import re

with open('cloned_site/about.html', 'r', encoding='utf-8') as f:
    html = f.read()

with open('cloned_site/about.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

decoded_chunks = []
for p in re.finditer(r'self\.__next_f\.push\(\[1,(.*?)\]\)', html, re.DOTALL):
    arg = p.group(1).strip()
    try:
        val = json.loads(arg)
        decoded_chunks.append(val)
    except Exception as e:
        print('JSON parse error:', e)

full_stream = ''.join(decoded_chunks)
print('Total full stream length in HTML:', len(full_stream))
print('RSC file length:', len(rsc))
print('Does full stream equal RSC?', full_stream == rsc)
if full_stream != rsc:
    # find where they differ
    for i in range(min(len(full_stream), len(rsc))):
        if full_stream[i] != rsc[i]:
            print(f'Mismatch at index {i}: HTML has {repr(full_stream[i:i+40])}, RSC has {repr(rsc[i:i+40])}')
            break

import re
import json

html_files = [
    'cloned_site/index.html',
    'cloned_site/about.html',
    'cloned_site/contact.html',
    'cloned_site/work.html',
    'cloned_site/work/mediscan.html',
    'cloned_site/work/outreach-os.html',
    'cloned_site/work/quelvyn-ai.html',
    'cloned_site/work/cloudfile-manager.html',
]

for fpath in html_files:
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # decode full stream of pushes
    decoded_chunks = []
    # match each self.__next_f.push([1,"..."])
    for p in re.finditer(r'self\.__next_f\.push\(\[1,(.*?)\]\)', html, re.DOTALL):
        arg = p.group(1).strip()
        try:
            val = json.loads(arg)
            decoded_chunks.append(val)
        except Exception as e:
            print('JSON parse error in', fpath, e)
    
    full_stream = ''.join(decoded_chunks)
    print(f"\n=== {fpath} (Full stream len: {len(full_stream)}) ===")
    
    # In full stream, find all :T
    t_matches = list(re.finditer(r'(\d+[a-f0-9]*):T([0-9a-fA-F]+),', full_stream))
    for m in t_matches:
        rid = m.group(1)
        old_hex = m.group(2)
        start = m.end()
        # Find next row
        next_m = list(re.finditer(r'(\n|^)([0-9a-f]+):(\[|"|I|H|T)', full_stream[start:]))
        if next_m:
            end = start + next_m[0].start()
            payload = full_stream[start:end].rstrip('\r\n')
            new_len_bytes = len(payload.encode('utf-8'))
            print(f"  Row {rid}: Old Hex {old_hex} ({int(old_hex,16)}), Real Len {hex(new_len_bytes)[2:]} ({new_len_bytes} bytes)")
            print(f"    Start: {payload[:40]}")
            print(f"    End:   {payload[-40:]}")
            print(f"    Next:  {full_stream[end:end+40]}")

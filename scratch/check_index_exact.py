with open('cloned_site/index.rsc', 'rb') as f:
    data = f.read()

import re
matches = list(re.finditer(rb'(\d+[a-f0-9]*):T([0-9a-fA-F]+),', data))
for m in matches:
    rid = m.group(1).decode('ascii')
    old_hex = m.group(2).decode('ascii')
    start = m.end()
    if data[start:start+10].startswith(b'{"@context'):
        end_match = re.search(rb'\}\]\}(\d+[a-f0-9]*:(\[|"|I|H))', data[start:])
        if end_match:
            end = start + end_match.start() + 4
            payload = data[start:end]
            next_row = end_match.group(1).decode('ascii')
            print(f"Index Row {rid}: len={len(payload)}, hex={hex(len(payload))[2:]}, next row is {next_row}")
        else:
            print(f"Index Row {rid}: Could not find end")
    elif data[start:start+10].startswith(b'## '):
        end_match = re.search(rb'\n(\d+[a-f0-9]*:(T|\[|I|H))', data[start:])
        if end_match:
            end = start + end_match.start()
            payload = data[start:end].rstrip(b'\r\n')
            next_row = end_match.group(1).decode('ascii')
            print(f"Index Row {rid} (Markdown): len={len(payload)}, hex={hex(len(payload))[2:]}, next row is {next_row}")

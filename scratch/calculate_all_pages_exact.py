import os
import re

# Let's inspect each file and find exactly where the T chunks end
files = [
    'cloned_site/contact.rsc',
    'cloned_site/work.rsc',
    'cloned_site/work/mediscan.rsc',
    'cloned_site/work/outreach-os.rsc',
    'cloned_site/work/quelvyn-ai.rsc',
    'cloned_site/work/cloudfile-manager.rsc',
]

for fpath in files:
    with open(fpath, 'rb') as f:
        data = f.read()
    print(f"\n==================== {fpath} ====================")
    matches = list(re.finditer(rb'(\d+[a-f0-9]*):T([0-9a-fA-F]+),', data))
    for m in matches:
        rid = m.group(1).decode('ascii')
        old_hex = m.group(2).decode('ascii')
        start = m.end()
        # What is the content?
        # If payload starts with {"@context":
        # It's a JSON-LD string! Where does JSON-LD string end?
        # At }}]} followed by the next row ID (like 8:[ or 9:[ or 17:[)
        if data[start:start+10].startswith(b'{"@context'):
            # Find the end of JSON-LD: }}]} followed by row ID
            end_match = re.search(rb'\}\]\}(\d+[a-f0-9]*:\[)', data[start:])
            if end_match:
                end = start + end_match.start() + 4 # include }}]}
                payload = data[start:end]
                next_row = end_match.group(1).decode('ascii')
                print(f"Row {rid} (JSON-LD): len={len(payload)}, hex={hex(len(payload))[2:]}, next row is {next_row}")
                print(f"  Start: {payload[:30]}")
                print(f"  End:   {payload[-30:]}")
            else:
                print(f"WARNING: Could not find JSON-LD end for Row {rid}")
        elif data[start:start+10].startswith(b'## '):
            # Markdown text chunk (e.g. on work page or index page)
            # Markdown text chunk ends before the next row ID (e.g. \n24:T or \n17:[)
            # Find next row: \n<id>:
            end_match = re.search(rb'\n(\d+[a-f0-9]*:(T|\[|I|H))', data[start:])
            if end_match:
                end = start + end_match.start()
                payload = data[start:end].rstrip(b'\r\n')
                next_row = end_match.group(1).decode('ascii')
                print(f"Row {rid} (Markdown): len={len(payload)}, hex={hex(len(payload))[2:]}, next row is {next_row}")
                print(f"  Start: {payload[:30]}")
                print(f"  End:   {payload[-30:]}")
            else:
                payload = data[start:].rstrip(b'\r\n')
                print(f"Row {rid} (Markdown to end): len={len(payload)}, hex={hex(len(payload))[2:]}")
        else:
            print(f"Row {rid}: Unknown payload type starting with {data[start:start+30]}")

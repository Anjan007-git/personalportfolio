import os
import re

files_to_check = [
    'cloned_site/about.rsc',
    'cloned_site/contact.rsc',
    'cloned_site/work.rsc',
    'cloned_site/index.rsc',
    'cloned_site/work/mediscan.rsc',
    'cloned_site/work/outreach-os.rsc',
    'cloned_site/work/quelvyn-ai.rsc',
    'cloned_site/work/cloudfile-manager.rsc',
]

for fpath in files_to_check:
    with open(fpath, 'rb') as f:
        data = f.read()
    print(f"\n==================== {fpath} ====================")
    matches = list(re.finditer(rb'(\d+[a-f0-9]*):T([0-9a-fA-F]+),', data))
    for m in matches:
        rid = m.group(1).decode('ascii')
        old_hex = m.group(2).decode('ascii')
        start = m.end()
        # Find where this payload ends
        # In RSC stream, every row after T ends before the next row ID.
        # Next row ID matches rb'(\n\d+[a-f0-9]*:|\}\]\}(\d+[a-f0-9]*:))'
        # Or let's search for next row pattern: rb'\n?[0-9a-f]+:(\[|"|I|H|T)'
        next_matches = list(re.finditer(rb'(\n|^)([0-9a-f]+):(\[|"|I|H|T)', data[start:]))
        if next_matches:
            end = start + next_matches[0].start()
            # If next_matches[0] started with \n, did payload have \r or \n?
            # In UNIX RSC, payload does not include trailing \n of row
            actual_payload = data[start:end].rstrip(b'\r\n')
            new_len = len(actual_payload)
            print(f"Row {rid}: Old Hex {old_hex} ({int(old_hex, 16)}), New Hex {hex(new_len)[2:]} ({new_len})")
            print(f"  Payload start: {actual_payload[:40]}")
            print(f"  Payload end:   {actual_payload[-40:]}")
            print(f"  Next starts:   {data[end:end+40]}")
        else:
            actual_payload = data[start:].rstrip(b'\r\n')
            new_len = len(actual_payload)
            print(f"Row {rid} (to end): Old Hex {old_hex}, New Hex {hex(new_len)[2:]} ({new_len})")

import re

files = [
    ('cloned_site/index.rsc', 'cloned_site/index.html'),
    ('cloned_site/about.rsc', 'cloned_site/about.html'),
    ('cloned_site/contact.rsc', 'cloned_site/contact.html'),
    ('cloned_site/work.rsc', 'cloned_site/work.html'),
    ('cloned_site/work/mediscan.rsc', 'cloned_site/work/mediscan.html'),
    ('cloned_site/work/outreach-os.rsc', 'cloned_site/work/outreach-os.html'),
    ('cloned_site/work/quelvyn-ai.rsc', 'cloned_site/work/quelvyn-ai.html'),
    ('cloned_site/work/cloudfile-manager.rsc', 'cloned_site/work/cloudfile-manager.html'),
]

for rsc_path, html_path in files:
    with open(rsc_path, 'rb') as f:
        data = f.read()
    print(f"\n==================== {rsc_path} ====================")
    matches = list(re.finditer(rb'(\d+[a-f0-9]*):T([0-9a-fA-F]+),', data))
    for m in matches:
        rid = m.group(1).decode('ascii')
        current_hex = m.group(2).decode('ascii')
        start = m.end()
        # Find next row ID
        # What is the next row? Look for b':[' or b':T' or b':I' or b':H' or b':"'
        next_row_match = re.search(rb'(\d+[a-f0-9]*):(\[|"|I|H|T)', data[start:])
        if next_row_match:
            # The next row starts at next_row_match.start()
            # BUT wait! Where does row header start?
            # next_row_match.start() is the start of the row_id digits!
            # E.g. b"8:[" starts at next_row_match.start()!
            exact_distance = next_row_match.start()
            # If there was a newline before the next row, was the newline part of payload or separator?
            # In UNIX RSC:
            # If payload was JSON-LD: }}]}8:[ -> NO newline!
            # If payload was markdown: ## Problem ... \n24:T -> there is a \n!
            # Does the parser consume \n?
            # In state 4 (Tag T):
            # The parser reads EXACTLY h bytes!
            # If the next row starts on a newline, does the parser read the \n?
            # Let's check state 4 in 1255-0046eeb68b7d2d4d.js:
            # `case 4: (b = s + h) > i.length && (b = -1)`
            # When b > -1, it slices `v` to `v + h` (s to s + h), and then: `s = b`!
            # If the byte at `s` is `\n` (10), does it skip \n?
            # LOOK AT LINE: `3 === f && s++`!
            # 3 is state 3 (newline delimited row)! State 3 skips \n!
            # State 4 DOES NOT SKIP \n!
            # IF STATE 4 IS FOLLOWED BY \n, THAT \n WOULD BE READ IN STATE 0 AS ROW ID IF NOT PART OF h!
            # Wait, in state 0: what happens to \n?
            # Let's check what state 0 does when b === 10 (\n)!
            next_row_id = next_row_match.group(1).decode('ascii')
            next_row_tag = next_row_match.group(2).decode('ascii')
            
            # Let's check what characters are between start and next_row_match.start()
            slice_end = start + next_row_match.start()
            slice_bytes = data[start:slice_end]
            
            print(f"Row {rid}: current_hex={current_hex} ({int(current_hex, 16)}), distance_to_next_id={exact_distance} (0x{exact_distance:x})")
            print(f"  Next row is: {next_row_id}:{next_row_tag}")
            print(f"  Last 10 bytes before next row ID: {repr(slice_bytes[-10:])}")

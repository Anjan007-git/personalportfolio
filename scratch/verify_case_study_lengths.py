import re

def check_chunks(filepath):
    with open(filepath, 'rb') as f:
        data = f.read()

    print(f"\n=== Checking {filepath} ===")
    matches = list(re.finditer(rb'(\d+[a-f0-9]*):T([0-9a-fA-F]+),', data))
    for m in matches:
        rid = m.group(1).decode('ascii')
        hdr_hex = m.group(2).decode('ascii')
        hdr_len = int(hdr_hex, 16)
        start = m.end()

        # Find where payload ends (next row ID or end of json-ld)
        # For json-ld, it ends at }}]} followed by next row ID
        if data[start:start+10].startswith(b'{"@context'):
            end_match = re.search(rb'\}\]\}(\d+[a-f0-9]*:(\[|I|H|\"|\$))', data[start:])
            if end_match:
                end = start + end_match.start() + 4
                actual_payload = data[start:end]
                actual_len = len(actual_payload)
                actual_hex = hex(actual_len)[2:]
                next_row = end_match.group(1).decode('ascii')
                print(f"Row {rid}: hdr={hdr_hex} ({hdr_len}) vs actual={actual_hex} ({actual_len}) | diff={actual_len - hdr_len} | next_row={next_row}")
            else:
                print(f"Row {rid}: Could not find end of JSON-LD")

check_chunks('cloned_site/work/mediscan.rsc')
check_chunks('cloned_site/work/outreach-os.rsc')
check_chunks('cloned_site/work/quelvyn-ai.rsc')
check_chunks('cloned_site/work/cloudfile-manager.rsc')

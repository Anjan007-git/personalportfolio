import re
import os

def analyze_file(filepath):
    with open(filepath, 'rb') as f:
        data = f.read()

    # Find all occurrences of b":T"
    matches = list(re.finditer(rb'(\d+[a-f0-9]*):T([0-9a-fA-F]+),', data))
    if not matches:
        return
    print(f"\n=== {filepath} (Found {len(matches)} text chunks) ===")
    for m in matches:
        row_id = m.group(1).decode('ascii')
        claimed_hex = m.group(2).decode('ascii')
        claimed_len = int(claimed_hex, 16)
        payload_start = m.end()
        # In RSC/HTML, how do we find where this payload actually ends?
        # A payload ends right where the next row starts!
        # What can the next row look like?
        # Next row starts with:
        # 1) A row ID followed by ':' (e.g. `8:` or `1c:` or `\n8:`)
        # Or 2) at the end of the string if it's the last chunk.
        # Let's inspect what is at payload_start + claimed_len:
        slice_at_claimed = data[payload_start + claimed_len - 20 : payload_start + claimed_len + 40]
        print(f"  Chunk {row_id}: Claimed {claimed_hex} ({claimed_len} bytes)")
        print(f"    Around claimed end: {repr(slice_at_claimed)}")

for root, dirs, files in os.walk('cloned_site'):
    for file in files:
        if file.endswith('.rsc') or file.endswith('.html'):
            analyze_file(os.path.join(root, file))

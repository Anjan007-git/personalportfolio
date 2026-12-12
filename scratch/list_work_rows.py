import re

with open('cloned_site/work.rsc', 'rb') as f:
    data = f.read()

# Let's find all row IDs in work.rsc
# A row starts with (^|\n)([0-9a-f]+):
rows = []
for m in re.finditer(rb'(^|\n)([0-9a-f]+):', data):
    row_id_hex = m.group(2).decode('ascii')
    row_id = int(row_id_hex, 16)
    rows.append((row_id_hex, row_id))

# Also check for inline row definitions after T chunks:
for m in re.finditer(rb'\}\]\}([0-9a-f]+):', data):
    row_id_hex = m.group(1).decode('ascii')
    row_id = int(row_id_hex, 16)
    rows.append((row_id_hex, row_id))

print(f"Total row definitions in work.rsc: {len(rows)}")
for rh, ri in rows:
    print(f"Row 0x{rh} ({ri})")

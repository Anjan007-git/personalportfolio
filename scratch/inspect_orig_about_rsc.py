import subprocess

out = subprocess.check_output(['git', 'show', 'HEAD:cloned_site/about.rsc'])
lines = out.split(b'\n')
print(f"Total lines in original about.rsc: {len(lines)}")
for idx, line in enumerate(lines):
    if b':T' in line:
        colon = line.find(b':T')
        row_id = line[:colon].decode('ascii')
        comma = line.find(b',', colon)
        hex_len = line[colon+2:comma].decode('ascii')
        dec_len = int(hex_len, 16)
        payload = line[comma+1:]
        print(f"Line {idx}: Row {row_id}, Tag T, Hex {hex_len} (Dec {dec_len}), Actual payload len: {len(payload)}")

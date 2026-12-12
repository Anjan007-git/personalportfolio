import re

def simulate_rsc_parser(stream_bytes):
    s = 0
    y = len(stream_bytes)
    row_state = 0
    row_id = 0
    row_tag = 0
    row_len = 0
    rows = []
    
    while s < y:
        b = stream_bytes[s]
        if row_state == 0:
            s += 1
            if b == ord(':'):
                row_state = 1
            else:
                val = (b - 87) if b > 96 else (b - 48)
                row_id = (row_id << 4) | val
            continue
        elif row_state == 1:
            # tag check
            if b in [ord('T'), ord('A'), ord('O'), ord('o'), ord('U'), ord('S'), ord('s'), ord('L'), ord('l'), ord('G'), ord('g'), ord('M'), ord('m'), ord('V')]:
                row_tag = b
                row_state = 2
                s += 1
            elif (64 < b < 91) or b == ord('#') or b == ord('r') or b == ord('x'):
                row_tag = b
                row_state = 3
                s += 1
            else:
                row_tag = 0
                row_state = 3
            continue
        elif row_state == 2:
            s += 1
            if b == ord(','):
                row_state = 4
            else:
                val = (b - 87) if b > 96 else (b - 48)
                row_len = (row_len << 4) | val
            continue
        elif row_state == 3:
            # newline delimited
            idx = stream_bytes.find(b'\n', s)
            if idx == -1:
                # rest of stream
                payload = stream_bytes[s:]
                s = y
            else:
                payload = stream_bytes[s:idx]
                s = idx + 1 # skip \n
            rows.append((row_id, chr(row_tag) if row_tag else '', row_len, payload))
            row_state = 0
            row_id = 0
            row_tag = 0
            row_len = 0
            continue
        elif row_state == 4:
            # exact row_len bytes
            if s + row_len > y:
                print(f"ERROR: stream ended while waiting for row {hex(row_id)} payload! Needed {row_len} bytes, only had {y - s}")
                return False, rows
            payload = stream_bytes[s:s+row_len]
            rows.append((row_id, chr(row_tag), row_len, payload))
            s += row_len
            row_state = 0
            row_id = 0
            row_tag = 0
            row_len = 0
            # Optional newline after T chunk? Let's check if next byte is \n
            if s < y and stream_bytes[s] == ord('\n'):
                s += 1
            continue

    if row_state != 0:
        print(f"ERROR: Stream ended in state {row_state} with pending row_id {hex(row_id)}!")
        return False, rows
    print("SUCCESS: Stream cleanly parsed all rows!")
    return True, rows

with open('cloned_site/about.rsc', 'rb') as f:
    stream_bytes = f.read()

ok, rows = simulate_rsc_parser(stream_bytes)
print(f"Parsed {len(rows)} rows.")
for rid, rtag, rlen, payload in rows:
    if rtag:
        print(f"Row {hex(rid)}: Tag {rtag}, Len {rlen} (0x{rlen:x}) -> payload len {len(payload)}")

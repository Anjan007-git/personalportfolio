with open('cloned_site/about.rsc', 'rb') as f:
    data = f.read()

# Let's find b"15:T"
idx15 = data.find(b"15:T")
print("idx15:", idx15)
header15 = data[idx15:idx15+10]
print("header15:", header15)

# what is after 15:T901,?
comma15 = data.find(b",", idx15)
hex_len_str = data[idx15+4:comma15].decode('ascii')
claimed_len = int(hex_len_str, 16)
print(f"Claimed len: 0x{hex_len_str} = {claimed_len}")

# Let's see what follows comma15 + 1:
content_start = comma15 + 1
# Where is the next row? Look for b'\n' or the start of the next row (like b'\n1e:T' or b'\n...')
next_row_idx = data.find(b"\n", content_start)
actual_text = data[content_start:content_start+claimed_len]
print(f"Bytes from content_start to next_row_idx: {next_row_idx - content_start}")
print(f"Byte right at content_start + claimed_len: {data[content_start+claimed_len:content_start+claimed_len+20]}")

# Let's inspect 1e:T
idx1e = data.find(b"1e:T")
print("\nidx1e:", idx1e)
comma1e = data.find(b",", idx1e)
hex_len_1e = data[idx1e+4:comma1e].decode('ascii')
claimed_1e = int(hex_len_1e, 16)
print(f"1e claimed len: 0x{hex_len_1e} = {claimed_1e}")
content_start_1e = comma1e + 1
print(f"Byte right at content_start_1e + claimed_1e: {data[content_start_1e+claimed_1e:content_start_1e+claimed_1e+20]}")

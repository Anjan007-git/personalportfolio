import re

with open('cloned_site/work/mediscan.rsc', 'rb') as f:
    d = f.read()

idx15 = d.find(b'15:T')
comma15 = d.find(b',', idx15)
print("Header:", d[idx15:comma15+1])
hdr_hex = d[idx15+4:comma15].decode('ascii')
hdr_len = int(hdr_hex, 16)

# Exactly hdr_len bytes:
payload = d[comma15+1:comma15+1+hdr_len]
after = d[comma15+1+hdr_len:comma15+1+hdr_len+20]
print(f"Payload ends with: {payload[-30:]}")
print(f"Bytes right after payload: {after}")

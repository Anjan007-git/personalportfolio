with open('cloned_site/about.rsc', 'rb') as f:
    data = f.read()

pos = 0
while True:
    pos = data.find(b"8:", pos)
    if pos == -1: break
    print(f"8: at {pos}: {data[max(0, pos-40):pos+60]}")
    pos += 2

pos = 0
while True:
    pos = data.find(b"9:", pos)
    if pos == -1: break
    print(f"9: at {pos}: {data[max(0, pos-40):pos+60]}")
    pos += 2

with open('cloned_site/index.rsc', 'rb') as f:
    rsc = f.read()

idx24 = rsc.find(b"24:T")
comma24 = rsc.find(b",", idx24)
start24 = comma24 + 1
idx9 = rsc.find(b"9:[", start24)
print(rsc[start24:idx9].decode('utf-8'))

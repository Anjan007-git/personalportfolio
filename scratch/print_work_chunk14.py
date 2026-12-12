with open('cloned_site/work.rsc', 'rb') as f:
    rsc = f.read()

idx14 = rsc.find(b"14:T")
comma14 = rsc.find(b",", idx14)
start14 = comma14 + 1
idx9 = rsc.find(b"9:[", start14)
print(rsc[start14:idx9].decode('utf-8'))

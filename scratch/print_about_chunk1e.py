with open('cloned_site/about.rsc', 'rb') as f:
    rsc = f.read()

idx1e = rsc.find(b"1e:T")
comma1e = rsc.find(b",", idx1e)
start1e = comma1e + 1
idx9 = rsc.find(b"9:[", start1e)
print(rsc[start1e:idx9].decode('utf-8'))

with open('cloned_site/about.rsc', 'rb') as f:
    d = f.read()

idx1e = d.find(b'1e:T')
comma1e = d.find(b',', idx1e)
idx9 = d.find(b'9:[[', comma1e)
p1e = d[comma1e+1:idx9]
print("Payload 1e len:", len(p1e), hex(len(p1e)))

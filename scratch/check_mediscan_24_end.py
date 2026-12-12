with open('cloned_site/work/mediscan.rsc', 'rb') as f:
    d = f.read()

idx24 = d.find(b'24:T')
comma24 = d.find(b',', idx24)
idx9 = d.find(b'9:[[', comma24)
p24 = d[comma24+1:idx9]
print("p24 len:", len(p24), hex(len(p24)))
print("End of p24:", p24[-30:])

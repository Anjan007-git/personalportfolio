with open('cloned_site/about.rsc', 'rb') as f:
    d = f.read()

idx15 = d.find(b'15:T')
comma15 = d.find(b',', idx15)
idx8 = d.find(b'8:[', comma15)
p15 = d[comma15+1:idx8]
print("Payload 15 in about.rsc:")
print("len:", len(p15), hex(len(p15)))
for t in [b'Rapid', b'CredZen', b'B.Tech', b'World Peace']:
    if t in p15:
        print("  found", t)

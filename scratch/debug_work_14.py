with open('cloned_site/work.rsc', 'rb') as f:
    d = f.read()

idx = d.find(b'14:T')
print("At idx:", idx)
print(d[idx:idx+250])
# and find where 9: is
idx9 = d.find(b'9:[', idx)
print("At idx9:", idx9)
print(d[idx9-50:idx9+50])

with open('cloned_site/index.rsc', 'rb') as f:
    data = f.read()

idx15 = data.find(b"15:T")
comma15 = data.find(b",", idx15)
start15 = comma15 + 1
idx8 = data.find(b"8:[", start15)

print("idx15:", idx15)
print("start15:", start15)
print("idx8:", idx8)
print("Difference (idx8 - start15):", idx8 - start15, hex(idx8 - start15))
print("Bytes right around start15 + 2342:")
print(data[start15 + 2335 : start15 + 2350])

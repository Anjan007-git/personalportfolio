with open('cloned_site/work/mediscan.rsc', 'rb') as f:
    d = f.read()

idx15 = d.find(b'15:T')
comma15 = d.find(b',', idx15)
end15 = d.find(b'8:[', comma15+1)

payload15 = d[comma15+1:end15]
print("True payload15 len:", len(payload15), hex(len(payload15)))
print("True payload15 ends with:", payload15[-20:])
print("Next 10 bytes:", d[end15:end15+10])

idx24 = d.find(b'24:T')
comma24 = d.find(b',', idx24)
end24 = d.find(b'9:[', comma24+1)

payload24 = d[comma24+1:end24]
print("\nTrue payload24 len:", len(payload24), hex(len(payload24)))
print("True payload24 ends with:", payload24[-20:])
print("Next 10 bytes:", d[end24:end24+10])

with open('cloned_site/about.rsc', 'rb') as f:
    data = f.read()

# Find 15:T
idx15 = data.find(b"15:T")
comma15 = data.find(b",", idx15)
start15 = comma15 + 1
# End of 15 is right before b"8:["
end15 = data.find(b"8:[", start15)
payload15 = data[start15:end15]
len15 = len(payload15)
print(f"Row 15: len={len15}, hex={hex(len15)[2:]}")
print(f"Payload15 start: {payload15[:30]}")
print(f"Payload15 end:   {payload15[-30:]}")

# Find 1e:T
idx1e = data.find(b"1e:T")
comma1e = data.find(b",", idx1e)
start1e = comma1e + 1
# End of 1e is right before b"9:[["
end1e = data.find(b"9:[[", start1e)
payload1e = data[start1e:end1e]
len1e = len(payload1e)
print(f"\nRow 1e: len={len1e}, hex={hex(len1e)[2:]}")
print(f"Payload1e start: {payload1e[:30]}")
print(f"Payload1e end:   {payload1e[-30:]}")

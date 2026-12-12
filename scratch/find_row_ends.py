with open('cloned_site/about.rsc', 'rb') as f:
    data = f.read()

# Row 15:
idx15 = data.find(b"15:T")
comma15 = data.find(b",", idx15)
content_start15 = comma15 + 1
# Row 15 is JSON-LD schema starting with {"@context":
# Where does it end? Before the next row. What is the next row?
# Let's search for b"\n" after content_start15
newline15 = data.find(b"\n", content_start15)
print(f"Row 15 content ends at newline: {newline15}")
content15 = data[content_start15:newline15]
print("Row 15 content end chars:", content15[-30:])
print("Row 15 actual byte length:", len(content15), hex(len(content15)))
print("Next row starts with:", data[newline15+1:newline15+30])

# Row 1e:
idx1e = data.find(b"1e:T")
comma1e = data.find(b",", idx1e)
content_start1e = comma1e + 1
newline1e = data.find(b"\n", content_start1e)
content1e = data[content_start1e:newline1e]
print("\nRow 1e content end chars:", content1e[-30:])
print("Row 1e actual byte length:", len(content1e), hex(len(content1e)))
print("Next row starts with:", data[newline1e+1:newline1e+30])

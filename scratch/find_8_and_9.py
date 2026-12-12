with open('cloned_site/about.rsc', 'rb') as f:
    data = f.read()

# search for b"8:" and b"9:"
import re
print("Matches for 8:")
for m in re.finditer(rb'(\n|^)8:([^\n]+)', data):
    print(" ", m.group(0)[:100])

print("\nMatches for 9:")
for m in re.finditer(rb'(\n|^)9:([^\n]+)', data):
    print(" ", m.group(0)[:100])

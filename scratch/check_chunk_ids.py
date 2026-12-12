with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pushes = re.findall(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', c)

found_ids = []
for p in pushes:
    # chunk id is before first colon
    m = re.match(r'^([0-9a-fA-F]+):', p)
    if m:
        found_ids.append(m.group(1))

print("Found chunk IDs in index.html pushes:")
print(found_ids)

for target in ['8', '9', '14', '15', '16', '24', 'f', '18', 'e', 'd', 'c', 'b', 'a']:
    print(f"Target '{target}': {'PRESENT' if target in found_ids else 'MISSING'}")

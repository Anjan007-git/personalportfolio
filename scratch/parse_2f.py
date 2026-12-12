with open('scratch/row_2f.txt', 'r', encoding='utf-8') as f:
    l = f.read()

import json
payload = l[3:].strip()
data = json.loads(payload)
print("Type of data:", type(data))
print("Data structure:", data[0], data[1], data[2])
props = data[3]
print("Props keys:", list(props.keys()))
children = props['children']
print("Children structure:", children[0], children[1], children[2])
inner = children[3]['children']
print("Inner length:", len(inner))
print("Inner 0 structure:", inner[0][0], inner[0][1], inner[0][2], list(inner[0][3].keys()))
print("Inner 1 (items list?):", inner[1][0], inner[1][1], inner[1][2], list(inner[1][3].keys()))
items = inner[1][3]['children']
print(f"Items count: {len(items)}")
for i, item in enumerate(items):
    print(f"Item {i}: key={item[2]}, tag={item[1]}, media={item[3]['children'][3]['media']}")

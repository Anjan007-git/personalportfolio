import json

with open('cloned_site/next_image_map.json', 'r', encoding='utf-8') as f:
    img_map = json.load(f)

print(f"Original image map keys: {len(img_map)}")
keys_to_remove = [k for k in img_map if any(t in k for t in ['siri', 'rapid', 'credzen', 'mediq', 'ajinkya', 'fifa', 'ignisia'])]
print(f"Keys to remove: {len(keys_to_remove)}")
for k in keys_to_remove:
    del img_map[k]

with open('cloned_site/next_image_map.json', 'w', encoding='utf-8') as f:
    json.dump(img_map, f, indent=2)

print(f"Updated next_image_map.json, now {len(img_map)} keys.")

import json
import os
import hashlib

with open('cloned_site/next_image_map.json', 'r', encoding='utf-8') as f:
    img_map = json.load(f)

def md5(fname):
    h = hashlib.md5()
    with open(fname, 'rb') as f:
        for chunk in iter(lambda: f.read(4096), b""):
            h.update(chunk)
    return h.hexdigest()

portrait_cache_keys = [k for k in img_map if 'Blue%20Rim%20Light' in k or 'Anjan_Prajapati' in k]
print(f"Total portrait cache keys: {len(portrait_cache_keys)}")
for k in portrait_cache_keys[:5]:
    cache_rel = img_map[k]
    cache_path = os.path.join('cloned_site', cache_rel)
    print(k, cache_rel, os.path.exists(cache_path))
    if os.path.exists(cache_path):
        from PIL import Image
        im = Image.open(cache_path)
        print("   Size:", im.size, "Format:", im.format)

import os
from PIL import Image

p = 'cloned_site/_next/static/media'
for f in os.listdir(p):
    if 'anjan' in f.lower() or 'portrait' in f.lower() or 'blue' in f.lower():
        fp = os.path.join(p, f)
        if os.path.isfile(fp):
            try:
                im = Image.open(fp)
                print(f, im.size, im.format, im.mode)
            except Exception as e:
                print(f, os.path.getsize(fp), "bytes", e)

import os
import re

for root, dirs, files in os.walk('cloned_site/_next/static/chunks'):
    for f in files:
        if f.endswith('.js'):
            fp = os.path.join(root, f)
            with open(fp, 'r', encoding='utf-8', errors='ignore') as file:
                txt = file.read()
                if 'createFromFetch' in txt:
                    print(f"createFromFetch in {fp}")

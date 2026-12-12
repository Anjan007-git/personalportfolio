import os
import re

for root, dirs, files in os.walk('cloned_site'):
    for f in files:
        if f.endswith(('.html', '.rsc')):
            p = os.path.join(root, f)
            with open(p, 'r', encoding='utf-8', errors='ignore') as fp:
                c = fp.read()
            m = re.search(r'"workPreview":\{"media":\{.*?"title":"([^"]+)"', c)
            if m:
                print(f"{p}: title = {m.group(1)}")

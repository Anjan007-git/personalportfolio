import os

for root, dirs, files in os.walk('cloned_site/_next/static/chunks'):
    for f in files:
        if f.endswith('.js'):
            p = os.path.join(root, f)
            with open(p, 'r', encoding='utf-8') as fp:
                js = fp.read()
            if 'text-meta mb-3 text-muted' in js:
                print(f"Found in {f}")
                idx = js.find('text-meta mb-3 text-muted')
                print(js[max(0, idx-100):min(len(js), idx+300)])

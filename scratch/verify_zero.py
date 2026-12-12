import os

TERMS = [
    'tanish', 'bhavsar', 'mit-wpu', 'mit world peace', 'pune',
    'stark digital', 'cooked_guitarist', 'rapid-crisis-response',
    'credzen', 'ajinkya', 'fifa-2026', 'ignisia', 'blucarbon',
    'sre-copilot', 'awesome-dev-agents', 'anjan-dev'
]

found = []
for root, dirs, files in os.walk('cloned_site'):
    for f in files:
        if f.endswith(('.html', '.rsc', '.json', '.js', '.ts', '.xml', '.css')):
            fp = os.path.join(root, f)
            with open(fp, 'r', encoding='utf-8', errors='ignore') as file:
                txt = file.read().lower()
                for t in TERMS:
                    if t in txt:
                        found.append((t, fp))

print(f"Total findings across cloned_site: {len(found)}")
for t, fp in found:
    print(f"  {t} in {fp}")

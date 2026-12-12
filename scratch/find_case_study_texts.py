import re

files = [
    'cloned_site/work/mediscan.rsc',
    'cloned_site/work/outreach-os.rsc',
    'cloned_site/work/quelvyn-ai.rsc',
    'cloned_site/work/cloudfile-manager.rsc'
]

for fp in files:
    with open(fp, 'r', encoding='utf-8') as f:
        c = f.read()
    # find ## Problem
    idx = c.find('## Problem')
    if idx != -1:
        # find the chunk header right before ## Problem
        m = re.search(r'([0-9a-f]+:T[0-9a-f]+,)(## Problem.*)', c[idx-30:idx+200])
        print(f"{fp}: {m.group(1) if m else 'no header found'}")
    else:
        print(f"{fp}: ## Problem not found")

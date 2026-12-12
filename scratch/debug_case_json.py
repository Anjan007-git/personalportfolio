with open('cloned_site/work/quelvyn-ai.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
# check all json script tags
m = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.DOTALL)
for i, s in enumerate(m):
    import json
    try:
        json.loads(s)
        print(f"JSON-LD {i}: VALID")
    except Exception as e:
        print(f"JSON-LD {i}: INVALID - {e}")
        # print around error
        pos = getattr(e, 'pos', 0)
        print("  Snippet:", s[max(0, pos-40):min(len(s), pos+40)])

with open('cloned_site/about.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
schema_matches = re.findall(r'<script type="application/ld\+json">(.*?)</script>', c, re.DOTALL)
for i, s in enumerate(schema_matches):
    print(f"=== SCHEMA {i} ===")
    print(s)

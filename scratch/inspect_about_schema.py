with open('cloned_site/about.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
schema_matches = re.findall(r'<script type="application/ld\+json">.*?</script>', c, re.DOTALL)
print(f"Schema blocks in about.html: {len(schema_matches)}")
for s in schema_matches:
    print(s[:300])

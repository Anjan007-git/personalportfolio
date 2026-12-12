import re
import json

with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

# Let's extract the projects JSON
m = re.search(r'\[\{"id":1,"slug":".*?\}\]', c)
if m:
    data = json.loads(m.group(0))
    print("Projects in work.rsc:", len(data))
    for p in data:
        print(f"ID {p['id']}: {p['slug']} -> {p['title']} ({p.get('tagline')})")
        print("  role:", p.get('role'), "year:", p.get('year'))
        print("  stack:", p.get('stack'))
        print("  links:", p.get('links'))

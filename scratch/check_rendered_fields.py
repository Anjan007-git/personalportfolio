with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for l in lines:
    if l.startswith('17:'):
        import json
        data = json.loads(l[3:].strip())
        for p in data[3]['projects']:
            cats = " · ".join(p['categories'][:2]) + " · " + str(p['year'])
            text = p.get('summary') or p.get('tagline')
            print(f"Project {p['title']}:")
            print(f"  categories line: {cats}")
            print(f"  summary/tagline: {text}")

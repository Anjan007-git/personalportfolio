with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for l in lines:
    if l.startswith('20:'):
        import json
        payload = l[3:].strip()
        data = json.loads(payload)
        projects = data[3]['projects']
        print(f"Number of projects in work.rsc line 20: {len(projects)}")
        for p in projects:
            print(f"  {p['id']}: {p['slug']} ({p['title']})")

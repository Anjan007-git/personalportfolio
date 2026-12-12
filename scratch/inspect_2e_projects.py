with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for l in lines:
    if l.startswith('2e:'):
        import json
        payload = l[3:].strip()
        data = json.loads(payload)
        projects = data[3]['projects']
        print(f"Number of projects in 2e: {len(projects)}")
        print("Keys of project 0:", list(projects[0].keys()))
        print("Project 0:", json.dumps(projects[0], indent=2))

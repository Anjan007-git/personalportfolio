with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    for line in f:
        if line.startswith('17:'):
            print("Length of line 17:", len(line))
            import json
            payload = json.loads(line[3:])
            print("Keys:", payload[3].keys())
            projects = payload[3]['projects']
            print("Total projects:", len(projects))
            for p in projects:
                print(p['id'], p['slug'], p['title'])

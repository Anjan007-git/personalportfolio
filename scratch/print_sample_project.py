with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    for line in f:
        if line.startswith('17:'):
            import json
            payload = json.loads(line[3:])
            p = payload[3]['projects'][0]
            print(json.dumps(p, indent=2))

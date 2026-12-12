with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for l in lines:
    if l.startswith('20:'):
        import json
        payload = l[3:].strip()
        data = json.loads(payload)
        print("data keys or structure:", list(data[3].keys()) if isinstance(data[3], dict) else data[3])

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

index_2e = [l for l in lines if l.startswith('2e:')][0]
import json
data = json.loads(index_2e[3:].strip())
for p in data[3]['projects']:
    print(f"{p['slug']}: body={p.get('body')}")

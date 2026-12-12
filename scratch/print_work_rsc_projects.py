with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

import json
idx = rsc.find('17:[')
line = rsc[idx+3:].split('\n')[0]
projects_data = json.loads(line)
for p in projects_data[3]['projects']:
    print(p)

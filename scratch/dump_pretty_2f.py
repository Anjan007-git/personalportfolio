with open('scratch/row_2f.txt', 'r', encoding='utf-8') as f:
    l = f.read()

import json
data = json.loads(l[3:].strip())
with open('scratch/row_2f_pretty.json', 'w', encoding='utf-8') as out:
    json.dump(data, out, indent=2)

print("Pretty 2f dumped.")

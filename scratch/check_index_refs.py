import re

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

for r in ['6f', '70', '71', '72']:
    matches = [m.start() for m in re.finditer(rf'["$]{r}\b', rsc)]
    print(f"Index.rsc references to {r}: {len(matches)}")
    for pos in matches:
        print(" ", rsc[max(0, pos-20):min(len(rsc), pos+40)])

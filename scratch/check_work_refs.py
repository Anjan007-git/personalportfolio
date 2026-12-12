import re

with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

for r in ['23', '24', '25', '26', '27', '28', '29', '2a', '2b', '2c']:
    matches = [m.start() for m in re.finditer(rf'["$]{r}\b', rsc)]
    print(f"Row {r} references: {len(matches)}")

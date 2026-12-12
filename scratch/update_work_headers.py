import re

rules = [
    ('14', 'b82'),
    ('19', '925'),
    ('23', 'd30'),
    ('24', '8e3'),
    ('25', '97f'),
    ('26', '600'),
    ('27', '50e'),
    ('28', '93b'),
    ('29', 'b03'),
    ('2a', '651'),
    ('2b', '7a2'),
    ('2c', '712'),
]

for filepath in ['cloned_site/work.html', 'cloned_site/work/index.html']:
    with open(filepath, 'r', encoding='utf-8') as f:
        c = f.read()
    for rid, new_hex in rules:
        pattern = re.compile(rf'({re.escape(rid)}:T)[0-9a-fA-F]+,')
        c = pattern.sub(rf'\g<1>{new_hex},', c)
    with open(filepath, 'w', encoding='utf-8', newline='\n') as f:
        f.write(c)
    print(f"Updated headers in {filepath}")

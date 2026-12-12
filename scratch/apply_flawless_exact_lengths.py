import os
import re

exact_replacements = {
    'index': [
        ('15', '925'),
        ('24', '648'),
        ('6f', '50e'),
        ('70', 'd30'),
        ('71', '8e0'),
        ('72', '97a'),
    ],
    'about': [
        ('15', '925'),
        ('1e', 'e5f'),
    ],
    'contact': [
        ('19', '925'),
    ],
    'work': [
        ('14', 'b7e'),
        ('19', '925'),
        ('23', 'd30'),
        ('24', '8e0'),
        ('25', '97a'),
        ('26', '5fa'),
        ('27', '50e'),
        ('28', '93b'),
        ('29', 'b03'),
        ('2a', '651'),
        ('2b', '7a2'),
        ('2c', '712'),
    ],
    'mediscan': [
        ('15', '908'),
        ('24', '9bc'),
    ],
    'outreach-os': [
        ('15', '90a'),
        ('24', '9e7'),
    ],
    'quelvyn-ai': [
        ('15', '90a'),
        ('24', '9c4'),
    ],
    'cloudfile-manager': [
        ('15', '911'),
        ('24', 'a20'),
    ],
}

def apply_to_file(filepath, rules):
    if not os.path.exists(filepath):
        return
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    content = content.replace('\r\n', '\n').replace('\r', '')
    for rid, new_hex in rules:
        pattern = re.compile(rf'({re.escape(rid)}:T)[0-9a-fA-F]+,')
        content = pattern.sub(rf'\g<1>{new_hex},', content)
    with open(filepath, 'w', encoding='utf-8', newline='\n') as f:
        f.write(content)
    print(f"Updated: {filepath}")

for key, rules in exact_replacements.items():
    if key == 'index':
        apply_to_file('cloned_site/index.html', rules)
        apply_to_file('cloned_site/index.rsc', rules)
    elif key in ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']:
        apply_to_file(f'cloned_site/work/{key}.html', rules)
        apply_to_file(f'cloned_site/work/{key}.rsc', rules)
        apply_to_file(f'cloned_site/work/{key}/index.html', rules)
    else:
        apply_to_file(f'cloned_site/{key}.html', rules)
        apply_to_file(f'cloned_site/{key}.rsc', rules)
        apply_to_file(f'cloned_site/{key}/index.html', rules)

print("=== APPLIED FLAWLESS EXACT LENGTHS ===")

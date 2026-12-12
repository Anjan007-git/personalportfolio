import os
import re

exact_replacements = {
    'index': [
        ('15', '926'),
        ('24', '649'),
        ('6f', '50d'),
        ('70', 'd2f'),
        ('71', '8df'),
        ('72', '979'),
    ],
    'about': [
        ('15', '925'),
        ('1e', 'e5f'),
    ],
    'contact': [
        ('19', '926'),
    ],
    'work': [
        ('14', 'b7f'),
        ('19', '926'),
        ('23', 'd2f'),
        ('24', '8df'),
        ('25', '979'),
        ('26', '5f9'),
        ('27', '50d'),
        ('28', '93a'),
        ('29', 'b02'),
        ('2a', '650'),
        ('2b', '7a1'),
        ('2c', '711'),
    ],
    'mediscan': [
        ('15', '909'),
        ('24', '9bd'),
    ],
    'outreach-os': [
        ('15', '90b'),
        ('24', '9e8'),
    ],
    'quelvyn-ai': [
        ('15', '90b'),
        ('24', '9c5'),
    ],
    'cloudfile-manager': [
        ('15', '912'),
        ('24', 'a21'),
    ],
}

def apply_to_file(filepath, rules):
    if not os.path.exists(filepath):
        print(f"Skipping {filepath} (does not exist)")
        return
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Strip \r to keep line endings clean UNIX \n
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

print("=== APPLIED TRUE EXACT LENGTHS TO ALL PAGES ===")

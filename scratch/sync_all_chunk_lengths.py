import os
import re

# Dictionary of file patterns and their header replacements
# Note: we replace specifically row_id:T<any_hex>, with row_id:T<new_hex>,
replacements_per_file = {
    'index': [
        ('15', 'f27'),
        ('24', 'f9d'),
        ('6f', '50d'),
        ('70', 'd2f'),
        ('71', '8df'),
        ('72', '979'),
    ],
    'about': [
        ('15', 'f27'),
        ('1e', 'edc'),
    ],
    'contact': [
        ('19', 'f27'),
    ],
    'work': [
        ('14', 'd2c'),
        ('19', 'f27'),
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
        ('15', 'efd'),
        ('24', 'd8a'),
    ],
    'outreach-os': [
        ('15', 'f01'),
        ('24', 'db5'),
    ],
    'quelvyn-ai': [
        ('15', 'f01'),
        ('24', 'd92'),
    ],
    'cloudfile-manager': [
        ('15', 'f0f'),
        ('24', 'dee'),
    ],
}

def update_content(text, rules):
    for rid, new_hex in rules:
        # Match rid:T[0-9a-fA-F]+,
        pattern = re.compile(rf'({re.escape(rid)}:T)[0-9a-fA-F]+,')
        def repl(m):
            return f"{m.group(1)}{new_hex},"
        text = pattern.sub(repl, text)
    return text

# 1. Update HTML files and index.html sub-files
for key, rules in replacements_per_file.items():
    if key == 'index':
        targets = ['cloned_site/index.html']
    elif key in ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']:
        targets = [
            f'cloned_site/work/{key}.html',
            f'cloned_site/work/{key}/index.html',
        ]
    else:
        targets = [
            f'cloned_site/{key}.html',
            f'cloned_site/{key}/index.html',
        ]

    for target in targets:
        if os.path.exists(target):
            with open(target, 'r', encoding='utf-8') as f:
                content = f.read()
            new_content = update_content(content, rules)
            with open(target, 'w', encoding='utf-8', newline='\n') as f:
                f.write(new_content)
            print(f"Updated HTML: {target}")

# 2. Update RSC files (ensure UNIX newlines)
for key, rules in replacements_per_file.items():
    if key == 'index':
        rsc_path = 'cloned_site/index.rsc'
    elif key in ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']:
        rsc_path = f'cloned_site/work/{key}.rsc'
    else:
        rsc_path = f'cloned_site/{key}.rsc'

    if os.path.exists(rsc_path):
        with open(rsc_path, 'r', encoding='utf-8') as f:
            content = f.read()
        # strip \r
        content = content.replace('\r\n', '\n').replace('\r', '')
        new_content = update_content(content, rules)
        with open(rsc_path, 'w', encoding='utf-8', newline='\n') as f:
            f.write(new_content)
        print(f"Updated RSC: {rsc_path}")

print("=== ALL CHUNK HEADERS SYNCHRONIZED SUCCESSFULLY ===")

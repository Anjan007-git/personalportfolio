import json

def check_json(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    for i, l in enumerate(lines):
        if ':' in l:
            prefix, rest = l.split(':', 1)
            if rest.strip().startswith('['):
                try:
                    json.loads(rest.strip())
                except Exception as e:
                    print(f"{file_path} line {i} ({prefix}): {e}")

for s in ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']:
    check_json(f'cloned_site/work/{s}.rsc')

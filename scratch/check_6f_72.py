with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for l in lines:
    for prefix in ['6f:', '70:', '71:', '72:']:
        if l.startswith(prefix):
            print(f"{prefix} {l[:120]}")

with open('cloned_site/work/mediscan.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for l in lines:
    for prefix in ['27:', '28:', '29:', '2a:', '2b:', '2c:', '31:']:
        if l.startswith(prefix):
            print(f"{prefix} length={len(l)}, snippet={l[:120]}")

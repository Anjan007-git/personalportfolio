with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if 'mediscan' in l:
        print(f"work.rsc line {i}: {l[:100]}...")

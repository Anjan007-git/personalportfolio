with open('cloned_site/work/mediscan.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print(f"Total lines in mediscan.rsc: {len(lines)}")
for i, l in enumerate(lines[:30]):
    print(f"Line {i}: {l[:80]}")

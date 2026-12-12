with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc_lines = f.readlines()

print(f"Total lines in index.rsc: {len(rsc_lines)}")
for i, line in enumerate(rsc_lines[:10]):
    print(f"RSC line {i}: {line[:60]}...")

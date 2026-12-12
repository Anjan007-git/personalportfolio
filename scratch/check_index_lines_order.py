with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if l.startswith(('2e:', '2f:', '6f:', '70:', '71:', '72:')):
        print(f"Line {i}: {l[:50]}")

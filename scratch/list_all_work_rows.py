with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if ':T' in l:
        print(f"Line {i}: {l[:50]}")
    elif l.startswith(('17:', '18:', '19:', '1a:', '1b:', '1c:', '1d:', '1e:', '1f:', '20:', '21:', '22:')):
        print(f"Line {i}: {l[:50]}")

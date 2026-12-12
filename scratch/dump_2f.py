with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for l in lines:
    if l.startswith('2f:'):
        with open('scratch/row_2f.txt', 'w', encoding='utf-8') as out:
            out.write(l)
        print(f"Row 2f written: {len(l)} bytes")

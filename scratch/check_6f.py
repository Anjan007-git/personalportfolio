with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for l in lines:
    if l.startswith('6f:'):
        print("6f line:", l[:100])

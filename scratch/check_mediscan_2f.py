with open('cloned_site/work/mediscan.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if l.startswith('2f:'):
        print("mediscan row 2f snippet:")
        print(repr(l[950:1100]))

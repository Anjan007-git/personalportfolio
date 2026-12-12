with open('cloned_site/work/outreach-os.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

l = lines[47]
print(repr(l[950:1060]))

with open('cloned_site/about.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

l = lines[27]
idx = l.find("Rapid Crisis Response")
print(l[idx-300:idx+200])

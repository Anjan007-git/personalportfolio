with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

idx = c.find('workPreview')
print(c[max(0, idx-60):min(len(c), idx+250)])

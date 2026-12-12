import re

with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    c = f.read()

links = re.findall(r'/work/([a-zA-Z0-9_\-]+)', c)
print('Project slugs found in work.html:', sorted(set(links)))

with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c2 = f.read()
links2 = re.findall(r'/work/([a-zA-Z0-9_\-]+)', c2)
print('Project slugs found in index.html:', sorted(set(links2)))

with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

import re
slugs = re.findall(r'"slug":"([^"]+)"', c)
print('Project slugs in work.rsc:', slugs)
titles = re.findall(r'"title":"([^"]+)"', c)
print('Project titles in work.rsc:', titles)

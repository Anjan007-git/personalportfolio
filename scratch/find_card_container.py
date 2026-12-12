with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
# Find the container of the project list
m = re.search(r'(<ul[^>]*>(?:(?!</ul>).)*?BluCarbon.*?</ul>)', c, re.DOTALL)
if m:
    print("Found container UL! Length:", len(m.group(0)))
    # count LI items in this UL
    lis = re.findall(r'<li[^>]*>.*?</li>', m.group(0), re.DOTALL)
    print("Total LIs in container:", len(lis))
else:
    # check DIVs
    print("Not inside a simple UL. Searching for parent div.")
    pos = c.find('BluCarbon cover placeholder')
    print(c[max(0, pos-400):pos])

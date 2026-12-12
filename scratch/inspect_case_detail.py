with open('cloned_site/work/rapid-crisis-response.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
# check where title and metadata are
print("Main title:", re.findall(r'<h1[^>]*>.*?</h1>', c))
print("Problem text context:")
p_idx = c.find('Problem')
if p_idx != -1:
    print(c[p_idx:p_idx+400])

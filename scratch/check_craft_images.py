with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

import re
line_2f = [line for line in rsc.split('\n') if line.startswith('2f:')][0]
matches = re.findall(r'"src":"(/mockups-projects/[^"]+)"(?:,"alt":"([^"]*)")?', line_2f)
for m in matches:
    print(m)

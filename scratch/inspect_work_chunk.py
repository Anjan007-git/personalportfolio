with open('cloned_site/_next/static/chunks/app/(site)/work/page-681802aca63f1a1c.js', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = re.findall(r'(\b[a-zA-Z0-9_\-]+\.R6\b|\bprojects\b|\brapid-crisis\b|\bcredzen\b)', c)
print('Matches in work page chunk:', matches[:10])

# Let's inspect where R6 or projects array is defined
idx = c.find('rapid-crisis')
if idx != -1:
    print('Found rapid-crisis in work chunk:')
    print(c[max(0, idx-200):min(len(c), idx+400)])
else:
    print('rapid-crisis not hardcoded in work page chunk (it is passed as props from RSC/server!)')

import re

old_terms = [
    'rapid-crisis-response',
    'rapid crisis response',
    'credzen',
    'mediq',
    'ignisia',
    'ajinkya',
    'fifa',
    'blucarbon',
    'sre-copilot',
    'siri',
    'awesome-dev-agents'
]

for fp in ['cloned_site/contact.html', 'cloned_site/contact.rsc', 'cloned_site/contact/index.html']:
    with open(fp, 'r', encoding='utf-8') as f:
        c = f.read()
    found = {}
    for t in old_terms:
        cnt = len(re.findall(re.escape(t), c, re.IGNORECASE))
        if cnt:
            found[t] = cnt
    print(f"{fp}: {found}")

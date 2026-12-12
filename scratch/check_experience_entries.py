with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

import re
m = re.search(r'"experience":\[(.*?)\]', rsc)
if m:
    print("=== EXPERIENCE IN INDEX.RSC ===")
    print(m.group(0))

with open('cloned_site/about.rsc', 'r', encoding='utf-8') as f:
    rsc_about = f.read()

m_about = re.search(r'"experience":\[(.*?)\]', rsc_about)
if m_about:
    print("\n=== EXPERIENCE IN ABOUT.RSC ===")
    print(m_about.group(0))
else:
    # search where Lenovo is
    idx = rsc_about.find('Lenovo')
    print("\n=== AROUND LENOVO IN ABOUT.RSC ===")
    print(rsc_about[idx-100:idx+300])

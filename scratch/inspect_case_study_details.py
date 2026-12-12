import re

files = [
    ('MediScan', 'cloned_site/work/mediscan.rsc'),
    ('OutreachOS', 'cloned_site/work/outreach-os.rsc'),
    ('Quelvyn AI', 'cloned_site/work/quelvyn-ai.rsc'),
    ('CloudFile', 'cloned_site/work/cloudfile-manager.rsc')
]

for name, fp in files:
    with open(fp, 'r', encoding='utf-8') as f:
        c = f.read()
    print(f"\n================ {name} ================")
    # search for Problem text
    m_prob = re.search(r'0-Problem.*?"children":\[\["\$","p","p-0",\{"className":[^,]+,"children":"([^"]+)"\}', c)
    print("Problem:", m_prob.group(1)[:120] if m_prob else "not found")
    m_stack = re.findall(r'\["\$","li","([^"]+)",\{"className":"rounded-pill', c)
    print("Stack:", m_stack)

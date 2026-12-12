import re

files = [
    'cloned_site/work/mediscan.rsc',
    'cloned_site/work/outreach-os.rsc',
    'cloned_site/work/quelvyn-ai.rsc',
    'cloned_site/work/cloudfile-manager.rsc'
]

for fp in files:
    with open(fp, 'r', encoding='utf-8') as f:
        c = f.read()
    m_title = re.search(r'\["\$","h1",null,\{"className":[^,]+,"children":"([^"]+)"\}', c)
    m_tagline = re.search(r'\["\$","p",null,\{"className":"mt-6 max-w-\[44ch\][^"]+","children":"([^"]+)"\}', c)
    print(f"\n=== {fp} ===")
    print("H1 title:", m_title.group(1) if m_title else None)
    print("Tagline:", m_tagline.group(1) if m_tagline else None)

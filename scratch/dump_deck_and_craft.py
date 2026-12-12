with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
m = re.search(r'(<section id="work".*?</section>)', html, re.DOTALL)
if m:
    with open('scratch/deck_section_html.html', 'w', encoding='utf-8') as f_out:
        f_out.write(m.group(1))
    print(f"Wrote scratch/deck_section_html.html ({len(m.group(1))} bytes)")

m_craft = re.search(r'(<section id="craft".*?</section>)', html, re.DOTALL)
if m_craft:
    with open('scratch/craft_section_html.html', 'w', encoding='utf-8') as f_out:
        f_out.write(m_craft.group(1))
    print(f"Wrote scratch/craft_section_html.html ({len(m_craft.group(1))} bytes)")

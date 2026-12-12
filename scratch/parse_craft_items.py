with open('scratch/craft_section_html.html', 'r', encoding='utf-8') as f:
    craft = f.read()

import re
print("Craft section length:", len(craft))
items = re.findall(r'<li[^>]*>.*?</li>', craft, re.DOTALL)
print(f"Total li items in craft: {len(items)}")
for i, item in enumerate(items):
    m_alt = re.search(r'alt="([^"]*)"', item)
    m_src = re.search(r'src="([^"]*)"', item)
    print(f"Craft {i}: src={m_src.group(1) if m_src else None}, alt={m_alt.group(1)[:60] if m_alt else None}")

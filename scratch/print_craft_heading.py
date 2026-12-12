with open('scratch/craft_section_html.html', 'r', encoding='utf-8') as f:
    craft = f.read()

import re
print(re.sub(r'<[^>]+>', ' ', craft[:2000]))

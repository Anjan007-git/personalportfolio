with open('scratch/deck_section_html.html', 'r', encoding='utf-8') as f:
    deck = f.read()

import re
# check all text in deck section
print(re.sub(r'<[^>]+>', ' ', deck))

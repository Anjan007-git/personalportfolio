with open('scratch/deck_section_html.html', 'r', encoding='utf-8') as f:
    deck = f.read()

import re
idx = deck.find('col-span-12 lg:col-span-3 lg:col-start-10')
if idx == -1:
    idx = deck.rfind('col-span-12')
print(deck[idx:idx+3500])

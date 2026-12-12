with open('scratch/deck_section_html.html', 'r', encoding='utf-8') as f:
    deck = f.read()

import re
# find all text blocks between cards and end of deck
idx = deck.find('<div class="col-span-12 lg:col-span-3">')
print(deck[idx:idx+3500])

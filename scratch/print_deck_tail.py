with open('scratch/deck_section_html.html', 'r', encoding='utf-8') as f:
    deck = f.read()

import re
idx = deck.rfind('</article>')
print("From last </article> to end:")
print(deck[idx+10:])

with open('scratch/deck_section_html.html', 'r', encoding='utf-8') as f:
    deck = f.read()

import re
cards = re.findall(r'<article class="deck-card".*?</article>', deck, re.DOTALL)
print("=== CARD 0 FULL ===")
print(cards[0])

# Also check controller
m = re.search(r'(<div class="deck-controls".*?</div>\s*</div>)', deck, re.DOTALL)
if m:
    print("\n=== DECK CONTROLS ===")
    print(m.group(0))
else:
    # search where <button type="button" aria-label="Show
    idx = deck.find('aria-label="Show')
    print("\n=== AROUND CONTROLS ===")
    print(deck[idx-100:idx+600])

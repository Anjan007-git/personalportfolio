with open('scratch/deck_section_html.html', 'r', encoding='utf-8') as f:
    deck = f.read()

import re
# cards
cards = re.findall(r'<article class="deck-card".*?</article>', deck, re.DOTALL)
print(f"Cards count: {len(cards)}")
for i, c in enumerate(cards):
    print(f"\n--- Card {i} ---")
    # get href, title, year, tags, image
    href = re.search(r'href="([^"]+)"', c)
    title = re.search(r'<h3[^>]*>(.*?)</h3>', c)
    img = re.search(r'<img[^>]+src="([^"]+)"[^>]*alt="([^"]*)"', c)
    print(f"Href: {href.group(1) if href else None}")
    print(f"Title: {title.group(1) if title else None}")
    print(f"Img src: {img.group(1) if img else None}")
    print(f"Img alt: {img.group(2) if img else None}")

# controls
controls = re.findall(r'<button type="button" aria-label="Show [^"]+"', deck)
print(f"\nControls: {controls}")

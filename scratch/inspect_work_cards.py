with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
# Look for the grid or list of projects in work.html
# Find cards
cards = re.findall(r'<li[^>]*data-cursor="View"[^>]*>.*?</li>', c, re.DOTALL)
print(f"Total project cards found in work.html: {len(cards)}")
for i, card in enumerate(cards):
    title_m = re.search(r'<h2[^>]*>(.*?)</h2>', card)
    title = title_m.group(1) if title_m else "Unknown"
    href_m = re.search(r'href="(/work/[^"]+)"', card)
    href = href_m.group(1) if href_m else "No link"
    print(f"Card {i+1}: {title} -> {href}")

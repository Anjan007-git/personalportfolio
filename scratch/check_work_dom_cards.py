with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
m = re.findall(r'<li class="group[^>]*>.*?</li>', html, re.DOTALL)
print(f"Found {len(m)} li.group cards in work.html")
for i, card in enumerate(m):
    h2 = re.search(r'<h2[^>]*>(.*?)</h2>', card)
    print(f"Card {i}: {h2.group(1) if h2 else 'no h2'}")

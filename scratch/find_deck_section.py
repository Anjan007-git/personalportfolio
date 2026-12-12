with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
m = re.search(r'(<section[^>]*class="[^"]*deck[^"]*"[^>]*>.*?</section>)', html, re.DOTALL)
if not m:
    # try find deck wrapper
    m = re.search(r'(<div[^>]*class="[^"]*deck[^"]*"[^>]*>.*?</div>\s*</div>)', html, re.DOTALL)

if m:
    print(f"Deck section found! Length: {len(m.group(0))}")
    print(m.group(0)[:1000])
else:
    # search where deck-card is located
    idx = html.find('class="deck-card"')
    print("Around deck-card:", html[idx-200:idx+800])

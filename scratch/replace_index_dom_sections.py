import sys
sys.path.append('scratch')
import generate_clean_deck_dom as g_deck
import generate_clean_craft_dom as g_craft
import re

with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Replace <section id="work" ... </section>
m_work = re.search(r'(<section id="work".*?</section>)', html, re.DOTALL)
if m_work:
    clean_deck = g_deck.get_clean_deck_dom()
    html = html[:m_work.start()] + clean_deck + html[m_work.end():]
    print("Replaced Deck DOM in index.html")
else:
    print("Could not find section#work in index.html")

# Replace <section id="craft" ... </section>
m_craft = re.search(r'(<section id="craft".*?</section>)', html, re.DOTALL)
if m_craft:
    clean_craft = g_craft.get_clean_craft_dom()
    html = html[:m_craft.start()] + clean_craft + html[m_craft.end():]
    print("Replaced Craft DOM in index.html")
else:
    print("Could not find section#craft in index.html")

with open('cloned_site/index.html', 'w', encoding='utf-8', newline='\n') as f:
    f.write(html)
print("Updated cloned_site/index.html DOM.")

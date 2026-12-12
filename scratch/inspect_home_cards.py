with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Let's find the 4 cards in index.html
# Look for href="/work/
import re
links = list(re.finditer(r'<a[^>]+href="/work/([^"]+)"[^>]*>', html))
print(f"Found {len(links)} project links in index.html:")
for l in links:
    print(" ", l.group(0))

# Also look for project cards container in index.html
rail_idx = html.find('hero-mark-rail')
print("\nhero-mark-rail found at:", rail_idx)
if rail_idx != -1:
    print(html[rail_idx-50:rail_idx+400])

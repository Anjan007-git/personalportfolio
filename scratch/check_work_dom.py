with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

# find first <main> or <article> in html
import re
titles_in_html = re.findall(r'<h[23][^>]*>(.*?)</h[23]>', html)
print("Titles in work.html markup:", titles_in_html)

titles_in_rsc = re.findall(r'"title":"([^"]+)"', rsc)
print("Titles in work.rsc:", titles_in_rsc)

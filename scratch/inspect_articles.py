with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
articles = re.findall(r'<article[^>]*>.*?</article>', html, re.DOTALL)
print(f"Total <article> in work.html: {len(articles)}")
for idx, a in enumerate(articles[:4]):
    print(f"--- Article {idx+1} ---")
    print(a[:300])

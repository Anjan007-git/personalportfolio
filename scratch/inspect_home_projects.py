with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
links = list(re.finditer(r'<a[^>]+href="/work/([^"]+)"[^>]*>', html))
for l in links:
    print("Found link:", l.group(0))
    # print surrounding container
    start = max(0, l.start() - 200)
    end = min(len(html), l.end() + 600)
    print("Container snippet:\n", html[start:end])
    print("="*60)

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

for m in re.finditer(r'"projects":\[(.*?)\]', rsc):
    print("\nProjects array in index.rsc:")
    print(m.group(0)[:500])

with open('cloned_site/work/rapid-crisis-response.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
# Find main content headings
headings = re.findall(r'<h[1-4][^>]*>(.*?)</h[1-4]>', c)
print("Headings in rapid-crisis-response.html:")
for h in headings[:10]:
    print(" ", h)

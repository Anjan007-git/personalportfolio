with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
print("Work page ItemList schema snippet:")
m = re.search(r'\{"@type":"ItemList".*?\}\]', html)
if m:
    print(m.group(0)[:400])

print("\nWork page <ul> list items count:")
lis = re.findall(r'<li style="opacity:1;transform:none">.*?</li>', html, re.DOTALL)
print(f"Total <li> items: {len(lis)}")
for idx, li in enumerate(lis):
    title = re.search(r'<h2 class="text-h3">(.*?)</h2>', li)
    href = re.search(r'href="(.*?)"', li)
    print(f"  {idx+1}: {title.group(1) if title else 'None'} -> {href.group(1) if href else 'None'}")

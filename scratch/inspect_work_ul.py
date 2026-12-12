with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

ul_start = html.find('<ul class="grid gap-x-6 gap-y-10 md:grid-cols-2">')
ul_end = html.find('</ul>', ul_start) + 5

print(f"UL block starts at {ul_start}, ends at {ul_end}, length {ul_end - ul_start}")

# count <li> in this ul
import re
lis = re.findall(r'<li style="opacity:1;transform:none">.*?</li>', html[ul_start:ul_end], re.DOTALL)
print(f"Total <li> items in this <ul>: {len(lis)}")
for idx, li in enumerate(lis):
    title = re.search(r'<h2 class="text-h3">(.*?)</h2>', li)
    href = re.search(r'href="(.*?)"', li)
    print(f"  Item {idx+1}: {title.group(1) if title else 'No title'} -> {href.group(1) if href else 'No href'}")

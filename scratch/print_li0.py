with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

ul_start = html.find('<ul class="grid gap-x-6 gap-y-10 md:grid-cols-2">')
ul_end = html.find('</ul>', ul_start) + 5
ul_content = html[ul_start:ul_end]

import re
lis = re.findall(r'<li style="opacity:1;transform:none">.*?</li>', ul_content, re.DOTALL)
print(lis[0])

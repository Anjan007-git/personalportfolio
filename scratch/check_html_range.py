with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
idx23 = html.find('23:T')
print("idx23 in work.html:", idx23)
print(html[idx23-50:idx23+100])
idx17 = html.find('17:[', idx23)
print("idx17 in work.html:", idx17)
print(html[idx17-50:idx17+100])

with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
m = re.search(r'self\.__next_f\.push\(\[1,"17:.*?"\]\)', c)
if m:
    print("Found exact 17 push! Length:", len(m.group(0)))
else:
    print("Not found with exact 17 push. Searching for 17:")
    pos = c.find('17:[')
    if pos != -1:
        print("pos 17:[", pos)
        print(c[pos-50:pos+100])
    pos2 = c.find('17:\\[')
    if pos2 != -1:
        print("pos 17:\\[", pos2)
        print(c[pos2-50:pos2+100])

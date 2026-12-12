with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx2f = html.find('2f:[')
# find next row after 2f
import re
m = re.search(r'\\n([0-9a-f]+:\[)', html[idx2f:])
if m:
    print("Next row after 2f:", m.group(1))
    print("Relative pos:", m.start())

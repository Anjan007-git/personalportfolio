with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx2f = html.find('2f:[')
content = html[idx2f:idx2f+5239]
# check where 30:I or similar is inside content
import re
for m in re.finditer(r'([0-9a-f]+:[A-Za-z\[])', content):
    print(f"Row {m.group(1)} at offset {m.start()}")

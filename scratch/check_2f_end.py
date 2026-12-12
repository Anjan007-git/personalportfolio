with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx2f = html.find('2f:[')
print("2f snippet:")
print(repr(html[idx2f:idx2f+200]))
# find the end of row 2f (where next row begins: \n<id>:)
import re
m = re.search(r'\\n([0-9a-f]+:)', html[idx2f:])
print("Next row after 2f begins at:", m.group(1), "offset:", m.start())
print(repr(html[idx2f+m.start()-40:idx2f+m.start()+40]))

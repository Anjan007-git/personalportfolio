with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx2f = html.find('2f:[')
print(repr(html[idx2f+4943-60:idx2f+4943+60]))

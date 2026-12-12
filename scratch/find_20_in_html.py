with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx = html.find('20:[')
print("Found 20:[ at:", idx)
print(repr(html[idx-40:idx+60]))

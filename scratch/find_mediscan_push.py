with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx = html.find('MediScan')
print("Found MediScan at:", idx)
print(repr(html[idx-50:idx+150]))

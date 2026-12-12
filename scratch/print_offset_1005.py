with open('cloned_site/work/mediscan.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx2f = html.find('2f:[')
print(repr(html[idx2f+1000:idx2f+1200]))

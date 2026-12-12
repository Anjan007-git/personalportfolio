with open('cloned_site/work/mediscan.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx2f = html.find('2f:[')
print("idx2f:", idx2f)
# print 200 chars around position 1005 from idx2f
print(repr(html[idx2f+950:idx2f+1080]))

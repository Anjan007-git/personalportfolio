with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx2e = html.find('2e:[')
print("In index.html at idx2e:", idx2e)
print(repr(html[idx2e:idx2e+100]))

idx2f = html.find('2f:[')
print("In index.html at idx2f:", idx2f)
print(repr(html[idx2f:idx2f+100]))

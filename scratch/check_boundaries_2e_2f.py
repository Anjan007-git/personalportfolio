with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx2e = html.find('2e:[')
idx2f = html.find('2f:[', idx2e)
print("Between 2e and 2f:")
print(repr(html[idx2f-50:idx2f+10]))

idx3a = html.find('3a:[', idx2f)
print("Between 2f and 3a:")
print(repr(html[idx3a-50:idx3a+10]))

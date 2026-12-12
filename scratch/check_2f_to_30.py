with open('cloned_site/work/mediscan.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx2f = html.find('2f:[')
idx30 = html.find('30:[', idx2f)
print("Between idx2f and idx30:", idx30 - idx2f)
print("Tail before 30:[", repr(html[idx30-40:idx30]))

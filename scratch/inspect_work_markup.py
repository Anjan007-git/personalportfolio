with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx = html.find('Rapid Crisis Response')
print("Found at:", idx)
print(html[idx-100:idx+400])

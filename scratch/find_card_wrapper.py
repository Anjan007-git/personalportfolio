with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx = html.find('Rapid Crisis Response')
idx2 = html.find('Rapid Crisis Response', idx+1)
print(repr(html[idx2-300:idx2+500]))

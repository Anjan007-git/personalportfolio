with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx6f = html.find('6f:T50e')
idx2e = html.find('2e:[', idx6f)
print("idx6f in index.html:", idx6f)
print("html before idx6f:", html[idx6f-60:idx6f])
print("idx2e in index.html:", idx2e)
print("html before idx2e:", html[idx2e-60:idx2e])

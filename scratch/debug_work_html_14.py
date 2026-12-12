with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx = html.find('14:T')
print("In work.html at idx:", idx)
print(html[idx:idx+250])
idx9 = html.find('9:[', idx)
print("At idx9 in work.html:", idx9)
print(html[idx9-50:idx9+50])

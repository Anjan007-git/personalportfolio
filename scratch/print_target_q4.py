with open('cloned_site/about.html', 'r', encoding='utf-8') as f:
    html = f.read()

target = html[41870:42300]
print("Target snippet:")
print(repr(target[:350]))

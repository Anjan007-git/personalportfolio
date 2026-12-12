with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    c = f.read()

pos = c.lower().find('ignisia')
if pos != -1:
    print(c[max(0, pos-40):min(len(c), pos+100)])

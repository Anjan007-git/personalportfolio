with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

pos = html.find('15:T')
print("pos of 15:T:", pos)
if pos != -1:
    print(html[pos-50:pos+100])

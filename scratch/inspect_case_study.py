with open('cloned_site/work/rapid-crisis-response.html', 'r', encoding='utf-8') as f:
    c = f.read()

print("Length of rapid-crisis-response.html:", len(c))
t_start = c.find('<title>')
t_end = c.find('</title>')
print("Title tag:", c[t_start:t_end+8])

with open('cloned_site/work/rapid-crisis-response.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()
print("Length of rapid-crisis-response.rsc:", len(rsc))

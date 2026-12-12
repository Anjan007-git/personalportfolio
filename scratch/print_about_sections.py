with open('cloned_site/about.html', 'r', encoding='utf-8') as f:
    c = f.read()

idx1 = c.find('Off the screen')
print("=== Off the screen ===")
print(c[idx1-200:idx1+800])

idx2 = c.find('B.Tech, Computer Science')
print("=== Education ===")
print(c[idx2-200:idx2+600])

idx3 = c.find('Stark Digital')
print("=== Stark Digital ===")
print(c[idx3-200:idx3+600])

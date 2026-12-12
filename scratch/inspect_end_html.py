with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

print("Last 1000 characters of index.html:")
print(c[-1000:])

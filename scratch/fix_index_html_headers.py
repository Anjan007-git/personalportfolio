with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

REPLACEMENTS = [
    ('15:T901,', '15:Tee3,'),
    ('24:T648,', '24:Tf90,'),
    ('6f:T508,', '6f:T513,'),
    ('70:Td30,', '70:Td2f,'),
    ('71:T8e0,', '71:T8e3,'),
    ('72:T97a,', '72:T97e,')
]

for old, new in REPLACEMENTS:
    if old in html:
        print(f"Replacing {old} with {new} in index.html")
        html = html.replace(old, new)
    else:
        print(f"Not found: {old}")

with open('cloned_site/index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Updated index.html text chunk headers.")

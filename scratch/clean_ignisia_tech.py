for path in ['cloned_site/work.html', 'cloned_site/work.rsc', 'cloned_site/work/index.html']:
    with open(path, 'r', encoding='utf-8') as f:
        c = f.read()
    c = c.replace('ignisia.tech', 'anjanprajapati.vercel.app')
    c = c.replace('ignisia', 'quelvyn-ai')
    c = c.replace('Ignisia', 'Quelvyn AI')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(c)
    print(f"Cleaned {path}")

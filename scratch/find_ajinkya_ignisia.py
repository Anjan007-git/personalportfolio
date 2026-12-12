for path in ['cloned_site/index.html', 'cloned_site/index.rsc', 'cloned_site/work.html', 'cloned_site/work.rsc']:
    with open(path, 'r', encoding='utf-8') as f:
        c = f.read()
    for term in ['ajinkya', 'ignisia']:
        pos = c.lower().find(term)
        if pos != -1:
            print(f"--- {term} in {path} ---")
            print(c[max(0, pos-40):min(len(c), pos+120)])

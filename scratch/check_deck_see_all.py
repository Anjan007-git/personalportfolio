with open('cloned_site/_next/static/chunks/app/(site)/page-49b8b31183b97ce0.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('83959:')
print(js[idx+3500:idx+4500])

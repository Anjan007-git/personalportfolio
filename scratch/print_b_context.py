with open('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js', 'r', encoding='utf-8') as f:
    c = f.read()

pos = c.find('src:b.default')
print(c[max(0, pos-500):min(len(c), pos+500)])

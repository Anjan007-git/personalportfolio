with open('cloned_site/_next/static/chunks/app/(site)/page-a70c53c5b2724510.js', 'r', encoding='utf-8') as f:
    c = f.read()

pos = c.find('window.matchMedia("(hover: hover)')
print(c[pos:pos+400])

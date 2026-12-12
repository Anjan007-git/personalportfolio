with open('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js', 'r', encoding='utf-8') as f:
    c = f.read()

pos = c.find('c4a95cbb')
print("Position:", pos)
if pos != -1:
    print(c[max(0, pos-400):min(len(c), pos+400)])

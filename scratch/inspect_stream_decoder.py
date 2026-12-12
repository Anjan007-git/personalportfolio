with open('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'r', encoding='utf-8') as f:
    c = f.read()

pos = c.find('function es(e,t,r)')
print("Context around es (1000 chars before):")
print(c[max(0, pos-1000):pos])
print("\nContext after es (1000 chars):")
print(c[pos:pos+1000])

with open('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'r', encoding='utf-8') as f:
    c = f.read()

pos = c.find('let M=self.__next_f')
print("Position:", pos)
print(c[pos-500:pos+1500])

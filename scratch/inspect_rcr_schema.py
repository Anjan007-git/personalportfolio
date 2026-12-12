with open('cloned_site/work/rapid-crisis-response.html', 'r', encoding='utf-8') as f:
    c = f.read()

import json

pos15 = c.find('15:T901,')
s15 = c.find('<script>self.__next_f.push([1,"', pos15)
e15 = c.find('"])</script>', s15)
content15 = c[s15+len('<script>self.__next_f.push([1,"'):e15]
decoded15 = json.loads('"' + content15 + '"')
print("Schema 15 (Person):", len(decoded15.encode('utf-8')), "bytes")
print(decoded15[:300])

pos24 = c.find('24:Ta67,')
s24 = c.find('<script>self.__next_f.push([1,"', pos24)
e24 = c.find('"])</script>', s24)
content24 = c[s24+len('<script>self.__next_f.push([1,"'):e24]
decoded24 = json.loads('"' + content24 + '"')
print("\nSchema 24 (WebPage):", len(decoded24.encode('utf-8')), "bytes")
print(decoded24[:300])

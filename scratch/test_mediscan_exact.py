with open('cloned_site/work/rapid-crisis-response.html', 'r', encoding='utf-8') as f:
    template = f.read()

import json
import re

# In rapid-crisis-response.html, Schema 24 is:
pos24 = template.find('24:Ta67,')
s24 = template.find('<script>self.__next_f.push([1,"', pos24)
e24 = template.find('"])</script>', s24)
raw24 = template[s24+len('<script>self.__next_f.push([1,"'):e24]

# Let's replace in template:
html = template
html = html.replace('Rapid Crisis Response', 'MediScan')
html = html.replace('rapid-crisis-response', 'mediscan')

# Now find new raw24 in html:
pos24_new = html.find('24:T')
comma_pos = html.find(',', pos24_new)
s24_new = html.find('<script>self.__next_f.push([1,"', comma_pos)
e24_new = html.find('"])</script>', s24_new)
new_raw24 = html[s24_new+len('<script>self.__next_f.push([1,"'):e24_new]

decoded_new24 = json.loads('"' + new_raw24 + '"')
new_bytes = len(decoded_new24.encode('utf-8'))
new_hex = hex(new_bytes)[2:]
print(f"New Schema 24: actual decoded bytes = {new_bytes} (hex {new_hex})")

# Update header: 24:Ta67, -> 24:T<new_hex>,
html = html[:pos24_new] + f"24:T{new_hex}," + html[comma_pos+1:]

with open('cloned_site/work/mediscan.html', 'w', encoding='utf-8') as f:
    f.write(html)
with open('cloned_site/work/mediscan/index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Saved mediscan.html and mediscan/index.html with exact header.")

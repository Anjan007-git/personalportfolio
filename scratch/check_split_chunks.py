with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import json

for cid in ['6f', '70', '71', '72']:
    pos = html.find(f'{cid}:T')
    comma_pos = html.find(',', pos)
    end_script = html.find('"])</script>', comma_pos)
    after = html[end_script:end_script+100]
    # find next script push
    next_s = html.find('<script>self.__next_f.push([1,"', end_script)
    next_end = html.find('"])</script>', next_s + len('<script>self.__next_f.push([1,"'))
    raw_content = html[next_s + len('<script>self.__next_f.push([1,"'):next_end]
    decoded = json.loads('"' + raw_content + '"')
    print(f"Chunk {cid}: actual next script bytes = {len(decoded.encode('utf-8'))} (hex {hex(len(decoded.encode('utf-8')))[2:]})")

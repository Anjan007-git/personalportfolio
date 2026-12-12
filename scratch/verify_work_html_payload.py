import json

with open('cloned_site/work.rsc', 'rb') as f:
    rsc_data = f.read()

idx14 = rsc_data.find(b'14:T')
comma14 = rsc_data.find(b',', idx14)
idx9 = rsc_data.find(b'9:[', comma14)
old_payload = rsc_data[comma14+1:idx9]
print("Old payload len in work.rsc:", len(old_payload), hex(len(old_payload)))

with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

idx14_html = html.find('14:T')
end_script_idx = html.find('"])</script><script>self.__next_f.push([1,"9:[', idx14_html)
start_json_idx = html.find('{"@context"', idx14_html)
old_json_escaped = html[start_json_idx:end_script_idx]
print("Found old escaped json in work.html, length:", len(old_json_escaped))
# If we replace \" with "
old_json_unescaped = old_json_escaped.replace(r'\"', '"')
print("Unescaped length in work.html:", len(old_json_unescaped.encode('utf-8')))

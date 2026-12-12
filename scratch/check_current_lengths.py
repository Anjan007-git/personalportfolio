with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
import json

# Check 15
m15 = re.search(r'15:T([0-9a-fA-F]+),', html)
if m15:
    header_hex_15 = m15.group(1)
    pos15 = m15.end()
    # Find the next script push
    next_script_start = html.find('<script>self.__next_f.push([1,"', pos15)
    content_start = next_script_start + len('<script>self.__next_f.push([1,"')
    content_end = html.find('"])</script>', content_start)
    raw_content = html[content_start:content_end]
    decoded_15 = json.loads('"' + raw_content + '"')
    actual_bytes_15 = len(decoded_15.encode('utf-8'))
    print(f"Current 15: header={header_hex_15} (int: {int(header_hex_15, 16)}), actual decoded bytes={actual_bytes_15} (hex {hex(actual_bytes_15)[2:]})")

# Check 24
m24 = re.search(r'24:T([0-9a-fA-F]+),', html)
if m24:
    header_hex_24 = m24.group(1)
    pos24 = m24.end()
    next_script_start = html.find('<script>self.__next_f.push([1,"', pos24)
    content_start = next_script_start + len('<script>self.__next_f.push([1,"')
    content_end = html.find('"])</script>', content_start)
    raw_content = html[content_start:content_end]
    decoded_24 = json.loads('"' + raw_content + '"')
    actual_bytes_24 = len(decoded_24.encode('utf-8'))
    print(f"Current 24: header={header_hex_24} (int: {int(header_hex_24, 16)}), actual decoded bytes={actual_bytes_24} (hex {hex(actual_bytes_24)[2:]})")

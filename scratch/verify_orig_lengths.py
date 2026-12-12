import subprocess

orig_html = subprocess.check_output(['git', 'show', '313b7b4:cloned_site/index.html'], text=True)

# Find push for 15 content
pos15 = orig_html.find('15:T8f9,')
next_script_start = orig_html.find('<script>self.__next_f.push([1,"', pos15)
# Content of 15 starts inside this script
content_start = next_script_start + len('<script>self.__next_f.push([1,"')
content_end = orig_html.find('"])</script>', content_start)
content_15_raw = orig_html[content_start:content_end]

import json
content_15_decoded = json.loads('"' + content_15_raw + '"')
bytes_15 = len(content_15_decoded.encode('utf-8'))
print(f"Original 15: header was 8f9 ({int('8f9', 16)}), decoded bytes = {bytes_15}")

pos24 = orig_html.find('24:T638,')
next_script_start = orig_html.find('<script>self.__next_f.push([1,"', pos24)
content_start = next_script_start + len('<script>self.__next_f.push([1,"')
content_end = orig_html.find('"])</script>', content_start)
content_24_raw = orig_html[content_start:content_end]

content_24_decoded = json.loads('"' + content_24_raw + '"')
bytes_24 = len(content_24_decoded.encode('utf-8'))
print(f"Original 24: header was 638 ({int('638', 16)}), decoded bytes = {bytes_24}")

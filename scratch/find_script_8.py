with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
m = re.search(r'<script[^>]*>self\.__next_f\.push\(\[1,"8:.*?\]\)</script>', c)
if m:
    print("Found script for 8! Length:", len(m.group(0)))
    print(m.group(0)[:150])
else:
    print("NOT FOUND directly as <script>self.__next_f.push([1,\"8:...\"])</script>")
    # Let's search for "8:" in c
    pos = c.find('"8:[')
    print("pos of \"8:[ :", pos)
    if pos != -1:
        print(c[pos-50:pos+150])

with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
pushes = re.findall(r'<script>self\.__next_f\.push\(\[1,"(.*?)"\]\)</script>', html)
print(f"Total <script>self.__next_f.push scripts in index.html: {len(pushes)}")

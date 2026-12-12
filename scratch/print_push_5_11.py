with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pushes = re.findall(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', c)
print("Push 5:")
print(pushes[5][:300])
print("\nPush 11:")
print(pushes[11][:300])

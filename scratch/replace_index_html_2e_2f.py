import json

with open('scratch/generate_clean_homepage.py', 'r') as f:
    code = f.read()

# Let's import the prepared lines
import sys
sys.path.append('scratch')
import generate_clean_homepage as gen

with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Row 2e
idx2e = html.find('2e:[')
idx2f = html.find('2f:[', idx2e)
idx82 = html.find('82:I', idx2f)

# Find where the script push ends right before idx2f
# html[idx2e:idx2f] ends with \\n"])</script><script>self.__next_f.push([1,"
print("Between 2e and 2f tail:", repr(html[idx2f-50:idx2f]))
print("Between 2f and 82 tail:", repr(html[idx82-50:idx82]))

# New 2e script push:
# Since 2e starts at idx2e, we format gen.new_2e_line for html push:
escaped_2e = gen.new_2e_payload.replace('\\', '\\\\').replace('"', '\\"')
new_2e_push = f'2e:{escaped_2e}\\n"])</script><script>self.__next_f.push([1,"'

# New 2f script push:
escaped_2f = gen.new_2f_payload.replace('\\', '\\\\').replace('"', '\\"')
new_2f_push = f'2f:{escaped_2f}\\n"])</script><script>self.__next_f.push([1,"'

new_html = html[:idx2e] + new_2e_push + new_2f_push + html[idx82:]
with open('cloned_site/index.html', 'w', encoding='utf-8', newline='\n') as f:
    f.write(new_html)

print("Replaced 2e and 2f in index.html successfully.")

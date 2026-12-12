import subprocess
import re

out = subprocess.check_output(['git', 'log', '--oneline', 'cloned_site/index.html'], text=True)
first_commit = out.strip().split('\n')[-1].split()[0]
print(f"First commit: {first_commit}")

orig_html = subprocess.check_output(['git', 'show', f'{first_commit}:cloned_site/index.html'], text=True)

# Find chunk 8 and chunk 9 in orig_html
pos8 = orig_html.find('"8:[')
if pos8 != -1:
    print("Original chunk 8:")
    print(orig_html[pos8-10:pos8+300])

pos9 = orig_html.find('"9:[')
if pos9 != -1:
    print("\nOriginal chunk 9:")
    print(orig_html[pos9-10:pos9+300])

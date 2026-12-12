with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
scripts = [m.start() for m in re.finditer(r'<script', c)]
print(f"Total script tags in index.html: {len(scripts)}")

pos_8 = c.find('"8:[')
pos_bundle = c.find('1255-0046eeb68b7d2d4d.js')

print(f"Position of chunk 8 script: {pos_8}")
print(f"Position of 1255 bundle script: {pos_bundle}")

if pos_8 < pos_bundle:
    print("Chunk 8 is BEFORE 1255 bundle!")
else:
    print("Chunk 8 is AFTER 1255 bundle!")

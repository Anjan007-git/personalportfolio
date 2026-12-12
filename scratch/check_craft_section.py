with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

for i, line in enumerate(rsc.split('\n')):
    if line.startswith('2f:'):
        print(f"Line 2f length: {len(line)}")
        import json
        # Let's inspect images in line 2f
        import re
        imgs = re.findall(r'\{"src":"[^"]+","alt":"[^"]*"\}', line)
        for img in imgs:
            print(" ", img)

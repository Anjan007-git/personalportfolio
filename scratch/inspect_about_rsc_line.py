with open('cloned_site/about.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if "Rapid Crisis Response" in l:
        print(f"Line {i}: {l[:150]}...{l[-150:]}")

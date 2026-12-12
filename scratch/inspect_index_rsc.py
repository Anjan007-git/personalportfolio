with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

lines = rsc.split('\n')
print(f"Total lines in index.rsc: {len(lines)}")
for i, line in enumerate(lines):
    if any(k in line for k in ['ajinkya', 'rapid-crisis', 'credzen', 'mediq', 'deck']):
        print(f"Line {i} ({line[:30]}...): length={len(line)}")
        # print snippet
        for k in ['ajinkya', 'rapid-crisis', 'credzen', 'mediq', 'deck']:
            idx = line.find(k)
            if idx != -1:
                print(f"  found '{k}' at {idx}: {line[max(0, idx-50):min(len(line), idx+150)]}")

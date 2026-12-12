with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

lines = rsc.split('\n')
idx23 = [i for i, l in enumerate(lines) if l.startswith('23:T')][0]
idx17 = [i for i, l in enumerate(lines) if l.startswith('17:')][0]

new_lines = lines[:idx23] + lines[idx17:]
new_rsc = '\n'.join(new_lines)

# Backup work.rsc
with open('cloned_site/work.rsc.bak', 'w', encoding='utf-8') as f:
    f.write(rsc)

with open('cloned_site/work.rsc', 'w', encoding='utf-8') as f:
    f.write(new_rsc)

print(f"Removed {idx17 - idx23} lines from work.rsc. New total lines: {len(new_lines)}")

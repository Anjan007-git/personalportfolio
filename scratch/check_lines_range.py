import re

with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

# Let's see what is between line 37 and line 383
lines = rsc.split('\n')
print(f"Lines before: {len(lines)}")
# Find line with 23:T and line with 17:
idx23 = None
idx17 = None
for i, l in enumerate(lines):
    if l.startswith('23:T'):
        idx23 = i
    if l.startswith('17:'):
        idx17 = i

print(f"idx23={idx23}, idx17={idx17}")

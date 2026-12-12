import os
import re

SEARCH_TERMS = [
    'MIT World Peace University', 'MIT-WPU', 'Pune', 'cooked_guitarist',
    'rapid-crisis-response', 'credzen', 'ajinkya-jadhav',
    'awesome-dev-agents', 'fifa-2026-dashboard', 'ignisia-26',
    'mediq', 'blucarbon', 'sre-copilot'
]

matches = []

for root, dirs, files in os.walk('cloned_site'):
    for f in files:
        if f.endswith(('.html', '.rsc', '.json', '.js', '.xml')):
            fp = os.path.join(root, f)
            with open(fp, 'r', encoding='utf-8', errors='ignore') as file:
                txt = file.read()
                for term in SEARCH_TERMS:
                    for m in re.finditer(re.escape(term), txt, re.IGNORECASE):
                        start = max(0, m.start() - 50)
                        end = min(len(txt), m.end() + 50)
                        matches.append((term, fp, txt[start:end].replace('\n', ' ')))

print(f"Total occurrences found in cloned_site: {len(matches)}")
# Print grouped by term
from collections import defaultdict
grouped = defaultdict(list)
for t, fp, snippet in matches:
    grouped[t].append((fp, snippet))

for t, occurrences in grouped.items():
    print(f"\n=== {t} ({len(occurrences)}) ===")
    for fp, snip in occurrences[:4]:
        print(f"  {fp}: ...{snip}...")

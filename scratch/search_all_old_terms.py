import os
import re

old_terms = [
    'rapid-crisis-response',
    'rapid crisis response',
    'credzen',
    'mediq',
    'ignisia',
    'ajinkya',
    'fifa-2026',
    'fifa world cup',
    'blucarbon',
    'sre-copilot',
    'sre copilot',
    'siri',
    'awesome-dev-agents',
    'copilot agents'
]

results = {}

for root, dirs, files in os.walk('cloned_site'):
    # skip .git or node_modules if any
    for file in files:
        if file.endswith(('.html', '.rsc', '.json', '.js', '.ts', '.tsx', '.txt')):
            path = os.path.join(root, file)
            try:
                with open(path, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
            except Exception as e:
                continue
            
            for term in old_terms:
                count = len(re.findall(re.escape(term), content, re.IGNORECASE))
                if count > 0:
                    if path not in results:
                        results[path] = {}
                    results[path][term] = count

print(f"Files containing old terms: {len(results)}")
for path, term_counts in sorted(results.items()):
    print(f"\n{path}:")
    for t, c in term_counts.items():
        print(f"  {t}: {c}")

import os
import re

personal_terms = [
    'tanish',
    'bhavsar',
    'cooked_guitarist',
    'pune',
    'world peace',
    'mit-wpu',
    'stark digital'
]

results = {}

for root, dirs, files in os.walk('cloned_site'):
    for file in files:
        if file.endswith(('.html', '.rsc', '.json', '.js', '.ts', '.tsx', '.txt')):
            path = os.path.join(root, file)
            try:
                with open(path, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
            except Exception:
                continue

            for term in personal_terms:
                count = len(re.findall(re.escape(term), content, re.IGNORECASE))
                if count > 0:
                    if path not in results:
                        results[path] = {}
                    results[path][term] = count

print(f"Files containing original personal terms: {len(results)}")
for path, term_counts in sorted(results.items()):
    print(f"\n{path}:")
    for t, c in term_counts.items():
        print(f"  {t}: {c}")

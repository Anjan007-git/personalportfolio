import os

SEARCH_TERMS = [
    'Tanish', 'Bhavsar', 'MIT World Peace University', 'MIT-WPU',
    'Pune', 'Stark Digital', 'cooked_guitarist',
    'rapid-crisis-response', 'credzen', 'ajinkya-jadhav',
    'awesome-dev-agents', 'fifa-2026-dashboard', 'ignisia-26',
    'mediq', 'blucarbon', 'sre-copilot'
]

IGNORE_DIRS = {'.git', 'node_modules', 'scratch', 'quarantine', '.system_generated'}

matches = {t: [] for t in SEARCH_TERMS}

for root, dirs, files in os.walk('.'):
    # filter ignore dirs
    dirs[:] = [d for d in dirs if d not in IGNORE_DIRS and not d.startswith('.')]
    for f in files:
        if f.endswith(('.html', '.rsc', '.json', '.js', '.ts', '.tsx', '.xml', '.md')):
            fp = os.path.join(root, f)
            try:
                with open(fp, 'r', encoding='utf-8', errors='ignore') as file:
                    txt = file.read()
                    for term in SEARCH_TERMS:
                        if term.lower() in txt.lower():
                            matches[term].append(fp)
            except Exception as e:
                pass

print("=== AUDIT RESULTS ===")
for term, file_list in matches.items():
    if file_list:
        print(f"Term '{term}' found in {len(file_list)} files:")
        for fp in file_list:
            print(f"  - {fp}")
    else:
        print(f"Term '{term}': CLEAN (0 occurrences)")

old_slugs = [
    'rapid-crisis-response',
    'credzen',
    'mediq',
    'ignisia-26',
    'ajinkya-jadhav-photography',
    'fifa-2026-dashboard',
    'blucarbon',
    'sre-copilot',
    'siri',
    'awesome-dev-agents'
]

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

print("--- index.rsc matches ---")
for slug in old_slugs:
    cnt = rsc.count(slug)
    if cnt:
        print(f"  {slug}: {cnt} times")

with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

print("\n--- index.html matches ---")
for slug in old_slugs:
    cnt = html.count(slug)
    if cnt:
        print(f"  {slug}: {cnt} times")

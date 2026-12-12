import os
import re

urls = set()
emails = set()
github_links = set()
social_links = set()

for root, dirs, files in os.walk('cloned_site'):
    for file in files:
        if file.endswith(('.html', '.rsc', '.json', '.js', '.txt')):
            path = os.path.join(root, file)
            try:
                with open(path, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
                
                # Find all hrefs and urls
                for m in re.finditer(r'https?://[a-zA-Z0-9\.\-_/]+', content):
                    u = m.group(0)
                    if 'schema.org' not in u and 'w3.org' not in u and 'vercel.app' not in u:
                        urls.add((u, path))
                
                # Find emails
                for m in re.finditer(r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+', content):
                    emails.add((m.group(0), path))

            except Exception:
                pass

print("=== EXTERNAL URLS ===")
for u, p in sorted(urls):
    print(f"{u} (in {os.path.basename(p)})")

print("\n=== EMAILS ===")
for e, p in sorted(emails):
    print(f"{e} (in {os.path.basename(p)})")

import urllib.request
import json
import urllib.error

REPOS = [
    ("MediScan", "https://api.github.com/repos/Anjan007-git/mediscan", "https://github.com/Anjan007-git/mediscan"),
    ("Outreach OS", "https://api.github.com/repos/Anjan007-git/OutreachOS", "https://github.com/Anjan007-git/OutreachOS"),
    ("Quelvyn AI", "https://api.github.com/repos/Anjan007-git/quelvyn-ai", "https://github.com/Anjan007-git/quelvyn-ai"),
    ("CloudFile Manager", "https://api.github.com/repos/Anjan007-git/Cloudfilemanager", "https://github.com/Anjan007-git/Cloudfilemanager"),
    # Also check user profile repos
    ("All User Repos", "https://api.github.com/users/Anjan007-git/repos?per_page=100", "https://github.com/Anjan007-git")
]

headers = {'User-Agent': 'Mozilla/5.0'}

for name, api_url, web_url in REPOS:
    print(f"\n=== Checking {name} ===")
    try:
        req = urllib.request.Request(api_url, headers=headers)
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            if isinstance(data, dict):
                print(f"Exists: YES | Name: {data.get('name')} | Private: {data.get('private')}")
                print(f"Description: {data.get('description')}")
                print(f"Language: {data.get('language')} | Stars: {data.get('stargazers_count')} | Forks: {data.get('forks_count')}")
                print(f"Topics: {data.get('topics')}")
                print(f"Created: {data.get('created_at')} | Updated: {data.get('updated_at')}")
            elif isinstance(data, list):
                print(f"Total public repos on account: {len(data)}")
                for r in data:
                    print(f"  - {r.get('name')} (Lang: {r.get('language')}) - {r.get('description')}")
    except urllib.error.HTTPError as e:
        print(f"HTTPError {e.code}: {e.reason} for {api_url}")
    except Exception as e:
        print(f"Error: {e}")

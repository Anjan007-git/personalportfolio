import urllib.request
import json
import base64

headers = {'User-Agent': 'Mozilla/5.0'}

def inspect_repo_root(repo_name):
    print(f"\n=================== {repo_name} ===================")
    url = f"https://api.github.com/repos/Anjan007-git/{repo_name}/contents"
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as resp:
            contents = json.loads(resp.read().decode('utf-8'))
            for item in contents:
                print(f"  {item['name']} ({item['type']})")
                if item['name'].lower() in ['package.json', 'readme.md']:
                    # fetch content
                    f_req = urllib.request.Request(item['url'], headers=headers)
                    with urllib.request.urlopen(f_req) as f_resp:
                        f_data = json.loads(f_resp.read().decode('utf-8'))
                        decoded = base64.b64decode(f_data['content']).decode('utf-8', errors='ignore')
                        print(f"--- Content of {item['name']} (first 400 chars) ---")
                        print(decoded[:400])
                        print("-" * 30)
    except Exception as e:
        print(f"Error inspecting {repo_name}: {e}")

inspect_repo_root('MediScan')
inspect_repo_root('OutreachOS')
inspect_repo_root('Cloudfilemanager')

import os

for root, dirs, files in os.walk('cloned_site'):
    for f in files:
        if f.endswith(('.js', '.html', '.rsc', '.json', '.css')):
            fp = os.path.join(root, f)
            try:
                with open(fp, 'r', encoding='utf-8', errors='ignore') as file:
                    txt = file.read()
                    if 'Blue Rim Light' in txt or 'c4a95cbb' in txt or 'Anjan_Prajapati' in txt:
                        print(f"Found in {fp}")
            except Exception as e:
                pass

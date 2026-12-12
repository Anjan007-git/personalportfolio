with open('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js', 'r', encoding='utf-8') as f:
    c = f.read()

import re
# Find module ID for c4a95cbb
# Usually something like 12345:(e,t,r)=>{...src:"/_next/static/media/Blue Rim Light Portrait.c4a95cbb.png"...}
m = re.search(r'(\d+):\s*\(e,t,r\)=>\{[^}]*c4a95cbb', c)
if m:
    mod_id = m.group(1)
    print(f"Module ID: {mod_id}")
    # find where mod_id is required: r(mod_id) or similar
    refs = [m.start() for m in re.finditer(r'\b' + mod_id + r'\b', c)]
    print(f"References to module {mod_id}: {len(refs)}")
    for pos in refs:
        print("--- CONTEXT ---")
        print(c[max(0, pos-200):min(len(c), pos+200)])
else:
    print("Could not find module ID for c4a95cbb")

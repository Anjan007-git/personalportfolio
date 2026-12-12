import re
import glob

html_files = [
    'cloned_site/about.html',
    'cloned_site/about/index.html',
    'cloned_site/contact.html',
    'cloned_site/contact/index.html',
    'cloned_site/work.html',
    'cloned_site/work/index.html',
    'cloned_site/work/mediscan.html',
    'cloned_site/work/mediscan/index.html',
    'cloned_site/work/outreach-os.html',
    'cloned_site/work/outreach-os/index.html',
    'cloned_site/work/quelvyn-ai.html',
    'cloned_site/work/quelvyn-ai/index.html',
    'cloned_site/work/cloudfile-manager.html',
    'cloned_site/work/cloudfile-manager/index.html',
]

pattern = re.compile(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', re.DOTALL)

for path in html_files:
    try:
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print(f"Cannot read {path}: {e}")
        continue
    
    matches = pattern.findall(content)
    print(f"=== {path} (total pushes: {len(matches)}) ===")
    for idx, raw in enumerate(matches):
        # find all :T<hex>, in raw
        t_matches = list(re.finditer(r'([0-9a-f]+):T([0-9a-fA-F]+),', raw))
        if t_matches:
            for tm in t_matches:
                chunk_id = tm.group(1)
                claimed_hex = tm.group(2)
                claimed_len = int(claimed_hex, 16)
                # where does this chunk end?
                # either at the end of raw, or at next chunk?
                start_payload = tm.end()
                print(f"  Push {idx}: ID {chunk_id}, claimed {claimed_hex} ({claimed_len}), start at {start_payload}, total remaining chars {len(raw) - start_payload}")

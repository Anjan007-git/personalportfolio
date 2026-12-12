import json

with open('cloned_site/work/outreach-os.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if ':' in l:
        prefix, rest = l.split(':', 1)
        if rest.startswith('['):
            try:
                json.loads(rest.strip())
            except Exception as e:
                print(f"Line {i} ({prefix}) FAILED JSON: {e}")
                pos = getattr(e, 'pos', 0)
                print("  Snippet:", rest[max(0, pos-40):min(len(rest), pos+40)])

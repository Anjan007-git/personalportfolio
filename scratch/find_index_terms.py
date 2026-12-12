import re

def check_file(path):
    print(f"=== Checking {path} ===")
    with open(path, 'r', encoding='utf-8') as f:
        c = f.read()
    terms = ['Tanish', 'Bhavsar', 'MIT', 'Pune', 'Stark', 'cooked_guitarist',
             'rapid-crisis-response', 'credzen', 'awesome-dev-agents',
             'fifa-2026-dashboard', 'ajinkya-jadhav', 'ignisia-26', 'mediq',
             'blucarbon', 'siri', 'sre-copilot', 'Anjan-Dev']
    for t in terms:
        cnt = c.count(t)
        if cnt > 0:
            print(f"  {t}: {cnt} occurrences")
            for m in re.finditer(re.escape(t), c):
                start = max(0, m.start() - 60)
                end = min(len(c), m.end() + 60)
                print(f"    ...{c[start:end]}...")
                break

check_file('cloned_site/index.html')
check_file('cloned_site/index.rsc')

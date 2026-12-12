with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
for term in ['ajinkya', 'fifa', 'blucarbon', 'sre-copilot', 'siri', 'awesome-dev-agents']:
    for m in re.finditer(re.escape(term), html, re.IGNORECASE):
        start = max(0, m.start() - 50)
        end = min(len(html), m.end() + 70)
        print(f"Match for {term} at {m.start()}: {html[start:end]}")

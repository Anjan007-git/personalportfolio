with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    for i, line in enumerate(f):
        if any(term in line for term in ['blucarbon', 'sre-copilot', 'fifa-2026', 'ignisia-26', 'SIRI', 'Awesome Dev']):
            print(f"Line {i} starts with: {line[:30]} (length {len(line)})")

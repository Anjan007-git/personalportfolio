with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print("Line 27:", lines[27][:150])
if len(lines) > 291:
    print("Line 291:", lines[291][:150])
    print("Line 290:", lines[290][:150])
    print("Line 292:", lines[292][:150])

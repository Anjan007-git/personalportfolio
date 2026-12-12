with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
    html = f.read()

# find where the projects grid starts
idx = html.find('class="grid')
while idx != -1:
    snippet = html[idx:idx+200]
    if 'gap-' in snippet or 'href="/work/' in snippet:
        print("Found grid at", idx)
        print(snippet)
        break
    idx = html.find('class="grid', idx+1)

# find where href="/work/ starts
idx_work = html.find('href="/work/')
print("\nFirst work link at", idx_work)
print(html[idx_work-150:idx_work+350])

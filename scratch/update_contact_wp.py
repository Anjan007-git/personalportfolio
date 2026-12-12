old_wp = '"workPreview":{"media":{"url":"/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_35_02.png","width":1536,"height":1024,"alt":"The Emergency Core operations dashboard, with incident counts, two active alerts and their AI situation briefs","kind":"image"},"title":"Rapid Crisis Response","accent":"#E8363C"}'
new_wp = '"workPreview":{"media":{"url":"/mockups-projects/mediscan-cover.png","width":1450,"height":1085,"alt":"MediScan medicine analyzer dashboard and pharmaceutical insights","kind":"image"},"title":"MediScan","accent":"#3B82F6"}'

for fp in ['cloned_site/contact.rsc', 'cloned_site/contact.html', 'cloned_site/contact/index.html']:
    with open(fp, 'r', encoding='utf-8') as f:
        c = f.read()

    c = c.replace(old_wp.replace('"', '\\"'), new_wp.replace('"', '\\"'))
    c = c.replace(old_wp, new_wp)

    with open(fp, 'w', encoding='utf-8', newline='\n') as f:
        f.write(c)
    print(f"Updated {fp}")

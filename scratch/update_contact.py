import os

for fpath in [
    'cloned_site/contact.html',
    'cloned_site/contact/index.html',
    'cloned_site/contact.rsc'
]:
    if not os.path.exists(fpath):
        continue
    with open(fpath, 'r', encoding='utf-8') as f:
        c = f.read()

    c = c.replace('https://www.instagram.com/cooked_guitarist/', 'https://instagram.com/Anjanp979694')
    c = c.replace('https://instagram.com/cooked_guitarist', 'https://instagram.com/Anjanp979694')
    c = c.replace('cooked_guitarist', 'Anjanp979694')
    c = c.replace('"name":"MIT World Peace University"', '"name":"Shree LR Tiwari College of Engineering"')
    c = c.replace('\\"name\\":\\"MIT World Peace University\\"', '\\"name\\":\\"Shree LR Tiwari College of Engineering\\"')
    c = c.replace('"alumniOf":{"@type":"CollegeOrUniversity","name":"MIT World Peace University"},"award":["Top 100 — Google Solution Challenge 2026"],', '"alumniOf":{"@type":"CollegeOrUniversity","name":"Shree LR Tiwari College of Engineering, Mumbai"},')
    c = c.replace('\\"alumniOf\\":{\\"@type\\":\\"CollegeOrUniversity\\",\\"name\\":\\"MIT World Peace University\\"},\\"award\\":[\\"Top 100 — Google Solution Challenge 2026\\"],', '\\"alumniOf\\":{\\"@type\\":\\"CollegeOrUniversity\\",\\"name\\":\\"Shree LR Tiwari College of Engineering, Mumbai\\"},')
    c = c.replace('"award":["Top 100 — Google Solution Challenge 2026"],', '')
    c = c.replace('\\"award\\":[\\"Top 100 — Google Solution Challenge 2026\\"],', '')
    c = c.replace('https://github.com/Anjan-Dev', 'https://github.com/Anjan007-git')
    c = c.replace('https://leetcode.com/u/Anjan_dev', 'https://leetcode.com/u/Anjan007')
    c = c.replace('https://x.com/anjan_prajapati', 'https://x.com/AnjanXPrajapati')
    c = c.replace('https://www.linkedin.com/in/anjan-prajapati', 'https://linkedin.com/in/anjanprajapati')
    c = c.replace('Pune', 'Mumbai')

    with open(fpath, 'w', encoding='utf-8') as f:
        f.write(c)
    print("Updated", fpath)

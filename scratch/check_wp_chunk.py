def check_wp(filename):
    with open(filename, 'r', encoding='utf-8') as f:
        c = f.read()
    idx = c.find('workPreview')
    print(f"=== {filename} ===")
    print(c[max(0, idx-60):min(len(c), idx+220)])

check_wp('cloned_site/about.rsc')
check_wp('cloned_site/contact.rsc')
check_wp('cloned_site/index.rsc')

import subprocess

orig_html = subprocess.check_output(['git', 'show', '313b7b4:cloned_site/index.html'], text=True)

pos15 = orig_html.find('15:')
print("pos of '15:' in orig_html:", pos15)
if pos15 != -1:
    print(orig_html[pos15-50:pos15+200])

pos24 = orig_html.find('24:')
print("\npos of '24:' in orig_html:", pos24)
if pos24 != -1:
    print(orig_html[pos24-50:pos24+200])

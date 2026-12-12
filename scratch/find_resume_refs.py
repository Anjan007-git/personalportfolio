import glob
import re

for f in glob.glob('cloned_site/**/*.html', recursive=True):
    with open(f, 'r', encoding='utf-8') as fp:
        c = fp.read()
    links = re.findall(r'href=["\'][^"\']*(?:cv|resume|pdf)[^"\']*["\']', c, re.IGNORECASE)
    text = re.findall(r'[^>]{0,20}(?:resume|résumé)[^<]{0,20}', c, re.IGNORECASE)
    if links or text:
        print(f"=== {f} ===")
        if links: print("  Links:", links)
        if text: print("  Text:", text[:5])

def clean_html(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()

    idx23 = html.find('23:Td30')
    idx17 = html.find('17:[', idx23)

    # We want html before idx23: ends right after `\n`
    # and html from idx17 onwards
    new_html = html[:idx23] + html[idx17:]
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_html)
    print(f"Cleaned {filepath}")

clean_html('cloned_site/work.html')
clean_html('cloned_site/work/index.html')

import re
import os

def fix_file(slug):
    rsc_path = f"cloned_site/work/{slug}.rsc"
    with open(rsc_path, 'rb') as f:
        data = f.read()

    # Find 15:T
    idx15 = data.find(b'15:T')
    comma15 = data.find(b',', idx15)
    end15 = data.find(b'8:[', comma15+1)
    payload15 = data[comma15+1:end15]
    hex15 = hex(len(payload15))[2:]
    data = data[:idx15] + f"15:T{hex15},".encode('ascii') + payload15 + data[end15:]

    # Find 24:T
    idx24 = data.find(b'24:T')
    comma24 = data.find(b',', idx24)
    end24 = data.find(b'9:[', comma24+1)
    payload24 = data[comma24+1:end24]
    hex24 = hex(len(payload24))[2:]
    data = data[:idx24] + f"24:T{hex24},".encode('ascii') + payload24 + data[end24:]

    with open(rsc_path, 'wb') as f:
        f.write(data)
    print(f"{slug}.rsc: 15:T{hex15} ({len(payload15)}), 24:T{hex24} ({len(payload24)})")

    # Now update HTML
    for html_path in [f"cloned_site/work/{slug}.html", f"cloned_site/work/{slug}/index.html"]:
        if not os.path.exists(html_path):
            continue
        with open(html_path, 'r', encoding='utf-8') as f:
            html = f.read()

        html = re.sub(r'15:T[0-9a-fA-F]+,', f'15:T{hex15},', html)
        html = re.sub(r'24:T[0-9a-fA-F]+,', f'24:T{hex24},', html)

        with open(html_path, 'w', encoding='utf-8', newline='\n') as f:
            f.write(html)
        print(f"Updated {html_path}")

for slug in ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']:
    fix_file(slug)

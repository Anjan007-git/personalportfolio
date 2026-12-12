import re
import os

valid_2f_rsc = '2f:["$","div","4-System Implementation Details",{"className":"grid-12 gap-y-6 border-t border-line py-[clamp(2.5rem,5vw,4.5rem)] first:border-t-0 first:pt-0","children":[["$","div",null,{"className":"col-span-12 lg:col-span-4","children":["$","div",null,{"className":"lg:sticky lg:top-28","children":[["$","span",null,{"className":"text-meta text-muted","children":["(","05",")"]}],["$","h2",null,{"className":"mt-2 text-[clamp(1.875rem,3.4vw,3rem)]","children":"System Implementation Details"}]]}]}],["$","div",null,{"className":"col-span-12 lg:col-span-8","children":["$","div",null,{"className":"$undefined","children":[["$","ul","ul-0",{"className":"prose-list mb-6 max-w-[62ch]","children":["\\n",["$","li","li-0",{"className":"relative border-t border-line py-3.5 pl-7 first:border-t-0 first:pt-0 last:pb-0","children":[["$","strong","strong-0",{"className":"font-medium","children":"Client interface."}]," A responsive web frontend allowing instant search, category navigation, and structured data viewing."]}],"\\n",["$","li","li-1",{"className":"relative border-t border-line py-3.5 pl-7 first:border-t-0 first:pt-0 last:pb-0","children":[["$","strong","strong-0",{"className":"font-medium","children":"Backend services."}]," High-performance API endpoints providing secure data persistence and structured processing."]}],"\\n",["$","li","li-2",{"className":"relative border-t border-line py-3.5 pl-7 first:border-t-0 first:pt-0 last:pb-0","children":[["$","strong","strong-0",{"className":"font-medium","children":"The API."}]," ",["$","code","code-0",{"className":"rounded-[6px] bg-fg/[0.07] px-1.5 py-0.5 font-mono text-[0.86em]","children":"REST / GraphQL APIs"}]," validates request payloads against strict type definitions and schema rules."]}],"\\n"]}]]}]}]]}]'

escaped_2f_html = valid_2f_rsc[3:].replace('\\', '\\\\').replace('"', '\\"')

def fix_case_study(slug):
    rsc_path = f"cloned_site/work/{slug}.rsc"
    with open(rsc_path, 'r', encoding='utf-8') as f:
        rsc_lines = f.readlines()

    # Replace line 47 (2f)
    for i, l in enumerate(rsc_lines):
        if l.startswith('2f:'):
            rsc_lines[i] = valid_2f_rsc + '\n'

    with open(rsc_path, 'w', encoding='utf-8', newline='\n') as f:
        f.writelines(rsc_lines)

    # Now calculate exact byte lengths in RSC
    with open(rsc_path, 'rb') as f:
        data = f.read()

    # Fix Row 15:T
    idx15 = data.find(b'15:T')
    comma15 = data.find(b',', idx15)
    end_match15 = re.search(rb'\}\]\}(8:\[)', data[comma15+1:])
    if end_match15:
        end15 = comma15 + 1 + end_match15.start() + 4
        payload15 = data[comma15+1:end15]
        actual_len15 = len(payload15)
        hex15 = hex(actual_len15)[2:]
        data = data[:idx15] + f"15:T{hex15},".encode('ascii') + payload15 + data[end15:]

    # Fix Row 24:T
    idx24 = data.find(b'24:T')
    comma24 = data.find(b',', idx24)
    end_match24 = re.search(rb'\}\]\}(9:\[)', data[comma24+1:])
    if end_match24:
        end24 = comma24 + 1 + end_match24.start() + 4
        payload24 = data[comma24+1:end24]
        actual_len24 = len(payload24)
        hex24 = hex(actual_len24)[2:]
        data = data[:idx24] + f"24:T{hex24},".encode('ascii') + payload24 + data[end24:]

    with open(rsc_path, 'wb') as f:
        f.write(data)
    print(f"Fixed {rsc_path}: 15:T{hex15}, 24:T{hex24}")

    # Now fix HTML files
    for html_path in [f"cloned_site/work/{slug}.html", f"cloned_site/work/{slug}/index.html"]:
        if not os.path.exists(html_path):
            continue
        with open(html_path, 'r', encoding='utf-8') as f:
            html = f.read()

        # Update 15:T<hex>, in html
        html = re.sub(r'15:T[0-9a-fA-F]+,', f'15:T{hex15},', html)

        # Update 24:T<hex>, in html
        html = re.sub(r'24:T[0-9a-fA-F]+,', f'24:T{hex24},', html)

        # Replace 2f in html script push
        # Find 2f:[\"$\",\"div\",\"4-System Implementation Details\"...
        m_2f = re.search(r'2f:\["\\\$","div","4-System Implementation Details",.*?\]\]\}', html)
        if m_2f:
            html = html[:m_2f.start()] + "2f:" + escaped_2f_html + html[m_2f.end():]
        else:
            # try finding 2f:[\"$\",\"div\",\"4-
            m_2f_alt = re.search(r'2f:\["\\\$","div",".*?\]\]\}\]', html)
            if m_2f_alt:
                html = html[:m_2f_alt.start()] + "2f:" + escaped_2f_html + html[m_2f_alt.end():]

        with open(html_path, 'w', encoding='utf-8', newline='\n') as f:
            f.write(html)
        print(f"Fixed {html_path}")

for slug in ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']:
    fix_case_study(slug)

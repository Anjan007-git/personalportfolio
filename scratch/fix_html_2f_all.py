import os

valid_2f_rsc = '2f:["$","div","4-System Implementation Details",{"className":"grid-12 gap-y-6 border-t border-line py-[clamp(2.5rem,5vw,4.5rem)] first:border-t-0 first:pt-0","children":[["$","div",null,{"className":"col-span-12 lg:col-span-4","children":["$","div",null,{"className":"lg:sticky lg:top-28","children":[["$","span",null,{"className":"text-meta text-muted","children":["(","05",")"]}],["$","h2",null,{"className":"mt-2 text-[clamp(1.875rem,3.4vw,3rem)]","children":"System Implementation Details"}]]}]}],["$","div",null,{"className":"col-span-12 lg:col-span-8","children":["$","div",null,{"className":"$undefined","children":[["$","ul","ul-0",{"className":"prose-list mb-6 max-w-[62ch]","children":["\\n",["$","li","li-0",{"className":"relative border-t border-line py-3.5 pl-7 first:border-t-0 first:pt-0 last:pb-0","children":[["$","strong","strong-0",{"className":"font-medium","children":"Client interface."}]," A responsive web frontend allowing instant search, category navigation, and structured data viewing."]}],"\\n",["$","li","li-1",{"className":"relative border-t border-line py-3.5 pl-7 first:border-t-0 first:pt-0 last:pb-0","children":[["$","strong","strong-0",{"className":"font-medium","children":"Backend services."}]," High-performance API endpoints providing secure data persistence and structured processing."]}],"\\n",["$","li","li-2",{"className":"relative border-t border-line py-3.5 pl-7 first:border-t-0 first:pt-0 last:pb-0","children":[["$","strong","strong-0",{"className":"font-medium","children":"The API."}]," ",["$","code","code-0",{"className":"rounded-[6px] bg-fg/[0.07] px-1.5 py-0.5 font-mono text-[0.86em]","children":"REST / GraphQL APIs"}]," validates request payloads against strict type definitions and schema rules."]}],"\\n"]}]]}]}]]}]'

escaped_2f = valid_2f_rsc.replace('\\', '\\\\').replace('"', '\\"')

def fix_html_2f(html_path):
    if not os.path.exists(html_path):
        return
    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()

    idx2f = html.find('2f:[')
    idx30 = html.find('30:[', idx2f)
    if idx2f == -1 or idx30 == -1:
        print(f"ERR in {html_path}: idx2f={idx2f}, idx30={idx30}")
        return

    # Find the boundary before 30:[
    # It has ]</script><script>self.__next_f.push([1,"30:[
    boundary = '"])</script><script>self.__next_f.push([1,"'
    boundary_idx = html.rfind(boundary, idx2f, idx30)
    if boundary_idx == -1:
        print(f"ERR boundary in {html_path}")
        return

    replacement = escaped_2f + '\\n' + boundary
    new_html = html[:idx2f] + replacement + html[idx30:]
    with open(html_path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(new_html)
    print(f"Fixed {html_path}")

for slug in ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']:
    fix_html_2f(f'cloned_site/work/{slug}.html')
    fix_html_2f(f'cloned_site/work/{slug}/index.html')

import os
import re
import json

def fix_file_t_lengths(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        html = f.read()

    pattern = re.compile(r'([0-9a-fA-F]+):T([0-9a-fA-F]+),')
    
    # We will find each match, look ahead to find the text content, compute its exact UTF-8 byte length, and replace.
    replacements = []
    for m in pattern.finditer(html):
        cid = m.group(1)
        old_hex = m.group(2)
        pos = m.end()

        # Check if the push ends immediately after the comma:
        # e.g. 15:T8f9,"])</script>
        if html[pos:pos+11] == '"])</script>':
            # Next script contains the content
            next_s = html.find('<script>self.__next_f.push([1,"', pos)
            if next_s != -1:
                next_end = html.find('"])</script>', next_s + len('<script>self.__next_f.push([1,"'))
                raw_c = html[next_s + len('<script>self.__next_f.push([1,"'):next_end]
                try:
                    decoded = json.loads('"' + raw_c + '"')
                    actual_bytes = len(decoded.encode('utf-8'))
                    new_hex = hex(actual_bytes)[2:]
                    if old_hex != new_hex:
                        replacements.append((f"{cid}:T{old_hex},", f"{cid}:T{new_hex},", cid, old_hex, new_hex, actual_bytes))
                except Exception as e:
                    print(f"Error decoding split chunk {cid} in {file_path}: {e}")
        else:
            # Inline content inside the same script push
            # It goes until either the next newline+chunk_header or end of push '"])</script>'
            end_s = html.find('"])</script>', pos)
            if end_s != -1:
                raw_c = html[pos:end_s]
                # If there are subsequent chunks in this same push, like \n<next_id>:
                m_next = re.search(r'\\n([0-9a-fA-F]+):', raw_c)
                if m_next:
                    raw_c = raw_c[:m_next.start()]
                try:
                    decoded = json.loads('"' + raw_c + '"')
                    actual_bytes = len(decoded.encode('utf-8'))
                    new_hex = hex(actual_bytes)[2:]
                    if old_hex != new_hex:
                        replacements.append((f"{cid}:T{old_hex},", f"{cid}:T{new_hex},", cid, old_hex, new_hex, actual_bytes))
                except Exception as e:
                    print(f"Error decoding inline chunk {cid} in {file_path}: {e}")

    if replacements:
        print(f"Fixing {len(replacements)} chunks in {file_path}:")
        for old_str, new_str, cid, old_h, new_h, b in replacements:
            print(f"  {cid}: T{old_h} -> T{new_h} ({b} bytes)")
            html = html.replace(old_str, new_str)
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(html)

for root, dirs, files in os.walk('cloned_site'):
    for f in files:
        if f.endswith('.html'):
            fp = os.path.join(root, f)
            fix_file_t_lengths(fp)

print("=== ALL HTML T<HEX> LENGTHS SYNCHRONIZED ===")

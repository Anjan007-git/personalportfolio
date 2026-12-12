import os
import re
import json

def audit_file_chunks(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find all T<hex>,
    mismatches = []
    pattern = re.compile(r'([0-9a-fA-F]+):T([0-9a-fA-F]+),')
    for m in pattern.finditer(content):
        cid = m.group(1)
        old_hex = m.group(2)
        expected_len = int(old_hex, 16)
        pos = m.end()

        # Check if split push: ]");</script>
        if content[pos:pos+11] == '"])</script>':
            next_s = content.find('<script>self.__next_f.push([1,"', pos)
            if next_s != -1:
                next_end = content.find('"])</script>', next_s + len('<script>self.__next_f.push([1,"'))
                raw_c = content[next_s + len('<script>self.__next_f.push([1,"'):next_end]
                try:
                    decoded = json.loads('"' + raw_c + '"')
                    actual_len = len(decoded.encode('utf-8'))
                    if actual_len != expected_len:
                        mismatches.append((cid, old_hex, hex(actual_len)[2:], expected_len, actual_len))
                except:
                    pass
        else:
            # Inline content
            end_s = content.find('"])</script>', pos)
            if end_s != -1:
                raw_c = content[pos:end_s]
                try:
                    decoded = json.loads('"' + raw_c + '"')
                    actual_len = len(decoded.encode('utf-8'))
                    if actual_len != expected_len:
                        mismatches.append((cid, old_hex, hex(actual_len)[2:], expected_len, actual_len))
                except:
                    pass
    return mismatches

print("=== AUDITING ALL HTML FILES FOR TEXT CHUNK LENGTH MISMATCHES ===")
for root, dirs, files in os.walk('cloned_site'):
    for f in files:
        if f.endswith('.html'):
            fp = os.path.join(root, f)
            mis = audit_file_chunks(fp)
            if mis:
                print(f"Mismatches in {fp}:")
                for cid, old_h, new_h, exp, act in mis:
                    print(f"  Chunk {cid}: header T{old_h} ({exp}) != actual {act} (T{new_h})")
            else:
                pass

import re

def safe_replace_rsc(content, old_val, new_val):
    if old_val not in content:
        return content
    
    count = content.count(old_val)
    diff = (len(new_val.encode('utf-8')) - len(old_val.encode('utf-8'))) * count
    
    if diff == 0:
        return content.replace(old_val, new_val)
    
    # If diff != 0, check if this occurrence is inside a T<hex>, chunk
    # In RSC/Next HTML, a text chunk starts with :T<hex>,
    # We find all occurrences of old_val and check their enclosing T<hex>,
    pos = 0
    while True:
        idx = content.find(old_val, pos)
        if idx == -1:
            break
        
        # Look backwards for the nearest :T<hex>,
        # But make sure there is no newline or chunk boundary between them
        last_t = content.rfind(':T', 0, idx)
        if last_t != -1:
            # check chunk header: ([0-9a-fA-F]+):T([0-9a-fA-F]+),
            m = re.match(r'([0-9a-fA-F]+):T([0-9a-fA-F]+),', content[last_t-4:last_t+20])
            if not m:
                m = re.match(r'([0-9a-fA-F]+):T([0-9a-fA-F]+),', content[last_t-2:last_t+20])
            if not m:
                m = re.match(r'([0-9a-fA-F]+):T([0-9a-fA-F]+),', content[last_t-1:last_t+20])
            
            if m:
                cid = m.group(1)
                old_hex = m.group(2)
                single_diff = len(new_val.encode('utf-8')) - len(old_val.encode('utf-8'))
                new_len = int(old_hex, 16) + single_diff
                new_hex = hex(new_len)[2:]
                old_header = f"{cid}:T{old_hex},"
                new_header = f"{cid}:T{new_hex},"
                print(f"Updating chunk {cid} header from {old_header} to {new_header} (diff={single_diff})")
                content = content[:content.find(old_header)] + new_header + content[content.find(old_header)+len(old_header):]
        
        pos = idx + len(old_val)
        
    return content.replace(old_val, new_val)

print("Safe replace function defined.")

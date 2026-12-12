import os
import re

def fix_text_chunks_in_string(rsc_text):
    # Matches chunk line: <id>:T<hex>,<content until \n<id>:\n or \n<id>:>
    # Note: RSC format lines:
    # chunk header: (\n|^)([0-9a-fA-F]+):T([0-9a-fA-F]+),
    def replacer(match):
        prefix = match.group(1) # newline or start
        cid = match.group(2)
        old_hex = match.group(3)
        return f"{prefix}{cid}:T{old_hex},"

    # Let's parse all chunk positions
    # A chunk begins with: (^|\n)([0-9a-fA-F]+):
    chunks = []
    pattern = re.compile(r'(?:^|\n)([0-9a-fA-F]+):')
    for m in pattern.finditer(rsc_text):
        cid = m.group(1)
        start = m.start()
        if rsc_text[start] == '\n':
            start += 1
        chunks.append((cid, start))

    new_text_parts = []
    for i in range(len(chunks)):
        cid, start = chunks[i]
        end = chunks[i+1][1] if i + 1 < len(chunks) else len(rsc_text)
        chunk_str = rsc_text[start:end]
        
        # check if this chunk is a text chunk :T<hex>,
        m_t = re.match(r'^([0-9a-fA-F]+):T([0-9a-fA-F]+),(.*)', chunk_str, re.DOTALL)
        if m_t:
            cid = m_t.group(1)
            old_hex = m_t.group(2)
            content = m_t.group(3)
            # Content should not include the trailing newline if it's the boundary
            if content.endswith('\n'):
                actual_content = content[:-1]
                trailing = '\n'
            else:
                actual_content = content
                trailing = ''
            
            actual_bytes = len(actual_content.encode('utf-8'))
            new_hex = hex(actual_bytes)[2:]
            if old_hex != new_hex:
                print(f"Fixing chunk {cid}: T{old_hex} -> T{new_hex} (bytes: {actual_bytes})")
            chunk_str = f"{cid}:T{new_hex},{actual_content}{trailing}"

        new_text_parts.append(chunk_str)

    return ''.join(new_text_parts)

# Test on index.rsc
with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    orig = f.read()

fixed = fix_text_chunks_in_string(orig)
with open('cloned_site/index.rsc', 'w', encoding='utf-8') as f:
    f.write(fixed)
print("Updated index.rsc with exact text chunk lengths.")

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    c = f.read()

pos_15 = c.find('15:T')
print("pos_15:", pos_15)
# Find the next chunk line after pos_15: \n<id>:
import re
m = re.search(r'\n([0-9a-fA-F]+):', c[pos_15+5:])
if m:
    next_id = m.group(1)
    end_15 = pos_15 + 5 + m.start()
    content_15 = c[pos_15+5+m.start(1)-len(next_id)-1:end_15] # between comma and newline
    comma_idx = c.find(',', pos_15)
    content_15 = c[comma_idx+1:end_15]
    print(f"Content 15 between comma and newline:")
    print("Start:", content_15[:100])
    print("End:", content_15[-100:])
    byte_len = len(content_15.encode('utf-8'))
    print(f"Actual UTF-8 byte length: {byte_len} (hex {hex(byte_len)[2:]})")
    print(f"Followed by chunk {next_id}")

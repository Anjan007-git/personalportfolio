with open('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js', 'r', encoding='utf-8') as f:
    c = f.read()

# Let's search for "b." or variable assigned from 87944
# In layout: "b=r(87944)"
# Wait, look at:
# v=r(24202),w=r(73946),b=r(87944),g=r(53883);
import re
# find all occurrences of b. in the file
matches = [m.start() for m in re.finditer(r'\bb\.', c)]
print("b. occurrences:", len(matches))
for p in matches[:10]:
    print(c[max(0, p-50):min(len(c), p+100)])

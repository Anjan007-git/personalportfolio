import os
import re

# Let's search error boundary and chunk usages
with open('cloned_site/_next/static/chunks/app/error-ca1d986e379c1fda.js', 'r', encoding='utf-8') as f:
    err_chunk = f.read()

print("Error chunk loaded. Contains console.error(t):", 'console.error(t)' in err_chunk)

# Check server.js error handling
with open('server.js', 'r', encoding='utf-8') as f:
    server_js = f.read()

print("Server.js lines:", len(server_js.split('\n')))
print("RSC handling in server.js:", 'isRSC' in server_js)

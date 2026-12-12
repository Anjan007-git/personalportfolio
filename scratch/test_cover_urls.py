import urllib.request

urls = [
    'http://localhost:3000/mockups-projects/mediscan-cover.png',
    'http://localhost:3000/mockups-projects/outreach-cover.png',
    'http://localhost:3000/mockups-projects/quelvyn-cover.png',
    'http://localhost:3000/mockups-projects/cloudfile-cover.png',
    'http://localhost:3000/_next/image?url=%2Fmockups-projects%2Fmediscan-cover.png&w=3840&q=75'
]

for u in urls:
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
        res = urllib.request.urlopen(req)
        print(f"OK {res.status}: {u[:60]}... ({len(res.read())} bytes)")
    except Exception as e:
        print(f"ERR {u}: {e}")

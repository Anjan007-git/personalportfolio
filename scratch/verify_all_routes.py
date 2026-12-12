import urllib.request
import urllib.error

ROUTES = [
    '/',
    '/about',
    '/work',
    '/contact',
    '/work/mediscan',
    '/work/outreach-os',
    '/work/quelvyn-ai',
    '/work/cloudfile-manager',
    '/sitemap.xml',
    '/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FBlue%20Rim%20Light%20Portrait.c4a95cbb.png&w=256&q=75',
    '/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fanjan-card.d1f0a3aa.png&w=640&q=75',
    '/_next/static/media/Anjan_Prajapati.png'
]

print("=== VERIFYING ROUTES ON LOCAL SERVER (PORT 3000) ===")
all_passed = True
for r in ROUTES:
    url = f"http://localhost:3000{r}"
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as resp:
            status = resp.status
            content_type = resp.headers.get('Content-Type')
            data = resp.read()
            print(f"[{status}] {r} ({len(data)} bytes, {content_type})")
            if status != 200:
                all_passed = False
    except urllib.error.HTTPError as e:
        print(f"[FAILED {e.code}] {r}: {e.reason}")
        all_passed = False
    except Exception as e:
        print(f"[ERROR] {r}: {e}")
        all_passed = False

print("\n=== VERIFYING RSC HEADERS FOR CLIENT NAVIGATION ===")
RSC_ROUTES = ['/', '/about', '/work', '/contact', '/work/mediscan', '/work/outreach-os', '/work/quelvyn-ai', '/work/cloudfile-manager']
for r in RSC_ROUTES:
    url = f"http://localhost:3000{r}"
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'RSC': '1'})
        with urllib.request.urlopen(req) as resp:
            status = resp.status
            content_type = resp.headers.get('Content-Type')
            data = resp.read()
            print(f"RSC [{status}] {r} ({len(data)} bytes, {content_type})")
            if status != 200:
                all_passed = False
    except Exception as e:
        print(f"RSC [ERROR] {r}: {e}")
        all_passed = False

if all_passed:
    print("\n>>> ALL TESTS PASSED! ZERO 404s, ALL ROUTES 200 OK <<<")
else:
    print("\n>>> SOME TESTS FAILED <<<")

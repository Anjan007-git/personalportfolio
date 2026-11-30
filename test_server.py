import urllib.request

html_routes = [
    'http://localhost:3000/',
    'http://localhost:3000/about',
    'http://localhost:3000/work',
    'http://localhost:3000/contact',
    'http://localhost:3000/work/mediscan',
    'http://localhost:3000/work/outreach-os',
    'http://localhost:3000/work/quelvyn-ai',
    'http://localhost:3000/work/cloudfile-manager',
    'http://localhost:3000/index.html',
    'http://localhost:3000/about.html',
    'http://localhost:3000/about/index.html',
    'http://localhost:3000/contact.html',
    'http://localhost:3000/contact/index.html',
    'http://localhost:3000/work.html',
    'http://localhost:3000/work/index.html',
    'http://localhost:3000/work/mediscan.html',
    'http://localhost:3000/work/mediscan/index.html',
    'http://localhost:3000/work/outreach-os.html',
    'http://localhost:3000/work/outreach-os/index.html',
    'http://localhost:3000/work/quelvyn-ai.html',
    'http://localhost:3000/work/quelvyn-ai/index.html',
    'http://localhost:3000/work/cloudfile-manager.html',
    'http://localhost:3000/work/cloudfile-manager/index.html',
]

asset_urls = [
    'http://localhost:3000/_next/static/css/21f01898705a7723.css',
    'http://localhost:3000/_next/static/chunks/main-app-b7ac91ae224968d9.js',
    'http://localhost:3000/_next/static/chunks/app/(site)/work/%5Bslug%5D/page-d59fc2a7d0698fb2.js',
    'http://localhost:3000/_next/static/media/hero-portfolio.83853bb7.png',
    'http://localhost:3000/icons/Finder_Icon_macOS_Tahoe.png',
    'http://localhost:3000/_next/image?url=%2Fhands%2Fleft-hand.png&w=3840&q=75',
    'http://localhost:3000/desktop/wallpaper.webp',
    'http://localhost:3000/preloader-fallback.js?v=7'
]

all_passed = True
for u in html_routes + asset_urls:
    try:
        req = urllib.request.Request(u)
        with urllib.request.urlopen(req) as resp:
            ct = resp.headers.get('Content-Type')
            print(f'{u} -> {resp.status} ({ct}, {resp.length} bytes)')
            if u in html_routes:
                body = resp.read()
                if b'class="pre"' not in body or b'preloader-fallback.js?v=7' not in body:
                    print(f'{u} -> FAILED: missing preloader markup or fallback')
                    all_passed = False
    except Exception as e:
        print(f'{u} -> FAILED: {e}')
        all_passed = False

# Also test RSC header
try:
    rsc_req = urllib.request.Request('http://localhost:3000/about', headers={'RSC': '1'})
    with urllib.request.urlopen(rsc_req) as resp:
        ct = resp.headers.get('Content-Type')
        print(f'RSC Header: /about -> {resp.status} ({ct}, {resp.length} bytes)')
except Exception as e:
    print(f'RSC Header FAILED: {e}')
    all_passed = False

if all_passed:
    print('ALL ROUTE AND ASSET TESTS PASSED')


import re

def search_chunks(filename, pattern):
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    print(f"\n=== Searching {filename} for {pattern} ===")
    for m in re.finditer(pattern, content):
        start = max(0, m.start() - 50)
        end = min(len(content), m.end() + 150)
        print(f"Match at {m.start()}: {content[start:end]}")

if __name__ == '__main__':
    search_chunks('cloned_site/index.html', r'24:T[0-9a-f]+')
    search_chunks('cloned_site/index.rsc', r'24:T[0-9a-f]+')
    search_chunks('cloned_site/work.html', r'14:T[0-9a-f]+')
    search_chunks('cloned_site/work.rsc', r'14:T[0-9a-f]+')
    search_chunks('cloned_site/about.html', r'1e:T[0-9a-f]+')
    search_chunks('cloned_site/about.rsc', r'1e:T[0-9a-f]+')
    search_chunks('cloned_site/about.html', r'Rapid Crisis Response')

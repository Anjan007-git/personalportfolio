import re

def inspect_index():
    with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
        html = f.read()
    print("--- INDEX.HTML DECK CARDS ---")
    cards = re.findall(r'<article class="deck-card[^>]*>.*?</article>', html, re.DOTALL)
    print(f"Total deck cards found in index.html DOM: {len(cards)}")
    for i, c in enumerate(cards):
        print(f"Card {i}: {c[:120]}...")

    # Check for chunk 24
    m = re.search(r'24:T([0-9a-f]+),(\{.*?\})', html)
    if m:
        print(f"Index.html chunk 24 header: 24:T{m.group(1)}, content length: {len(m.group(2).encode('utf-8'))}")
        print(f"Chunk 24 snippet: {m.group(2)[:200]}...")

def inspect_work():
    with open('cloned_site/work.html', 'r', encoding='utf-8') as f:
        html = f.read()
    print("\n--- WORK.HTML SCHEMA CHUNK 14 ---")
    m = re.search(r'14:T([0-9a-f]+),(\{.*?\})', html)
    if m:
        print(f"Work.html chunk 14 header: 14:T{m.group(1)}, content length: {len(m.group(2).encode('utf-8'))}")
        print(f"Chunk 14 snippet: {m.group(2)[:200]}...")

def inspect_about():
    with open('cloned_site/about.html', 'r', encoding='utf-8') as f:
        html = f.read()
    print("\n--- ABOUT.HTML FAQ / DEGREE ---")
    matches = re.findall(r'(Rapid Crisis Response|CredZen|Ignisia|Ajinkya|FIFA|B\.Tech|World Peace)', html, re.IGNORECASE)
    print(f"Matches in about.html: {set(matches)}")

if __name__ == '__main__':
    inspect_index()
    inspect_work()
    inspect_about()

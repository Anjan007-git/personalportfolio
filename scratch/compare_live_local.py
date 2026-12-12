with open('scratch/live_vercel_index.html', 'r', encoding='utf-8') as f:
    live = f.read()

with open('cloned_site/index.html', 'r', encoding='utf-8') as f:
    local = f.read()

print("Live len:", len(live))
print("Local len:", len(local))
print("Are they identical?", live == local)

if live != local:
    # Let's find first mismatch
    for i in range(min(len(live), len(local))):
        if live[i] != local[i]:
            print(f"Mismatch at index {i}:")
            print("Live: ", repr(live[max(0, i-30):i+50]))
            print("Local:", repr(local[max(0, i-30):i+50]))
            break

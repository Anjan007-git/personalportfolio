import json

with open(r'C:\Users\anjan\.gemini\antigravity\brain\5123f7b0-0f23-4a60-8be4-e5c0bb034c8e\.system_generated\logs\transcript.jsonl', 'r', encoding='utf-8') as f:
    for i, line in enumerate(f):
        obj = json.loads(line)
        if obj.get('source') == 'USER_EXPLICIT':
            content = str(obj.get('content', ''))
            print(f"=== Turn {i} ===")
            print(content[:300])
            print("...")

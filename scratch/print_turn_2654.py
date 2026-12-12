import json

with open(r'C:\Users\anjan\.gemini\antigravity\brain\5123f7b0-0f23-4a60-8be4-e5c0bb034c8e\.system_generated\logs\transcript.jsonl', 'r', encoding='utf-8') as f:
    for i, line in enumerate(f):
        if i == 2654:
            obj = json.loads(line)
            print(obj.get('content'))

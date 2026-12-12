import json

with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    work_lines = f.readlines()
work_17 = [l for l in work_lines if l.startswith('17:')][0]
work_projects = json.loads(work_17[3:].strip())[3]['projects']

with open('cloned_site/index.rsc', 'r', encoding='utf-8') as f:
    index_lines = f.readlines()
index_2e = [l for l in index_lines if l.startswith('2e:')][0]
index_projects = json.loads(index_2e[3:].strip())[3]['projects']

print("Work project 0 keys:", sorted(work_projects[0].keys()))
print("Index project 0 keys:", sorted(index_projects[0].keys()))
print("Differences in keys:", set(index_projects[0].keys()) ^ set(work_projects[0].keys()))

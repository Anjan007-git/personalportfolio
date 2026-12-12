import re
import os

case_study_files = [
    'cloned_site/work/mediscan.html',
    'cloned_site/work/mediscan.rsc',
    'cloned_site/work/mediscan/index.html',
    'cloned_site/work/outreach-os.html',
    'cloned_site/work/outreach-os.rsc',
    'cloned_site/work/outreach-os/index.html',
    'cloned_site/work/quelvyn-ai.html',
    'cloned_site/work/quelvyn-ai.rsc',
    'cloned_site/work/quelvyn-ai/index.html',
    'cloned_site/work/cloudfile-manager.html',
    'cloned_site/work/cloudfile-manager.rsc',
    'cloned_site/work/cloudfile-manager/index.html'
]

terms = [
    'Google Solution Challenge',
    'Top 100',
    'walkie-talkie',
    'panic button',
    'panic device',
    'Emergency Core',
    'hotel',
    'Rapid Crisis'
]

for fp in case_study_files:
    if os.path.exists(fp):
        with open(fp, 'r', encoding='utf-8') as f:
            c = f.read()
        found = {t: len(re.findall(re.escape(t), c, re.IGNORECASE)) for t in terms if re.search(re.escape(t), c, re.IGNORECASE)}
        print(f"{fp}: {found}")

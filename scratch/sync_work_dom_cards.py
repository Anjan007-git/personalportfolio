import re

def update_cards(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()

    # Replacements for item 1 (Rapid Crisis Response -> MediScan)
    html = html.replace('/work/rapid-crisis-response', '/work/mediscan')
    html = html.replace('Rapid Crisis Response', 'MediScan')
    html = html.replace('A panic-button system for hotels and venues. When an alert fires, Gemini writes a situation brief and an action checklist, tasks go to available staff, and a live dashboard keeps everyone on the same picture.', 'Web application designed to analyze medicines and provide structured pharmaceutical information.')
    html = html.replace('AI/ML · Hardware<!-- --> · <!-- -->2026', 'Healthcare Utility · Web Application<!-- --> · <!-- -->2026')

    # Replacements for item 2 (CredZen -> OutreachOS)
    html = html.replace('/work/credzen', '/work/outreach-os')
    html = html.replace('CredZen', 'OutreachOS')
    html = html.replace('Explainable alternative credit scoring for India. Borrowers upload SMS or bank statements, a rule-engine flags risk factors and a dashboard walks them through how to improve their score.', 'Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.')
    html = html.replace('Fintech · Explainable AI<!-- --> · <!-- -->2026', 'Automation · Email Infrastructure<!-- --> · <!-- -->2026')

    # Replacements for item 3 (MediQ -> Quelvyn AI)
    html = html.replace('/work/mediq', '/work/quelvyn-ai')
    html = html.replace('MediQ', 'Quelvyn AI')
    html = html.replace('An AI-guided clinical assistant that listens to patient intake, generates SOAP notes, cross-checks against drug-interaction databases and drafts discharge instructions.', 'Multi-agent system engineering framework and autonomous task orchestration platform.')
    html = html.replace('Healthtech · AI<!-- --> · <!-- -->2026', 'Generative AI · Agentic Systems<!-- --> · <!-- -->2026')

    # Replacements for item 4 (Ignisia '26 -> CloudFile Manager)
    html = html.replace('/work/ignisia-26', '/work/cloudfile-manager')
    html = html.replace('Ignisia &#x27;26', 'CloudFile Manager')
    html = html.replace("Ignisia '26", 'CloudFile Manager')
    html = html.replace('The official portal for engineering&#x27;s flagship techno-cultural festival. Features live event registrations, schedule management, team ticketing and payment gateway integration.', 'Cloud asset storage and file management application with local and cloud uploads.')
    html = html.replace('Web · Live Event<!-- --> · <!-- -->2026', 'Cloud Storage · Web Application<!-- --> · <!-- -->2026')

    with open(filepath, 'w', encoding='utf-8', newline='\n') as f:
        f.write(html)
    print(f"Updated DOM cards in {filepath}")

update_cards('cloned_site/work.html')
update_cards('cloned_site/work/index.html')

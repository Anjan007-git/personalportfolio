import os
import re

print("Starting deep purge of remaining terms in cloned_site...")

# Replacements dictionary (exact and case variants)
REPLACEMENTS = [
    # Identity & Location
    ("cooked_guitarist", "Anjanp979694"),
    ("MIT World Peace University, Pune", "Shree LR Tiwari College of Engineering, Mumbai"),
    ("MIT World Peace University", "Shree LR Tiwari College of Engineering"),
    ("MIT-WPU's", "an engineering"),
    ("MIT-WPU&#x27;s", "an engineering"),
    ("MIT-WPU", "engineering"),
    ("Pune, India", "Mumbai, India"),
    ("in Pune,", "in Mumbai,"),
    ("in Pune.", "in Mumbai."),
    ("in Pune", "in Mumbai"),
    ("Stark Digital Media Services", "Lenovo"),
    ("https://www.starkdigital.net/", "https://www.lenovo.com/"),
    ("Top 100 — Google Solution Challenge 2026", "Gen AI & Agentic Systems"),

    # About page text
    ("Live work includes CredZen, Ignisia &#x27;26, Ajinkya Jadhav Photography and FIFA 2026 Dashboard.", "Key projects include MediScan, Outreach OS, Quelvyn AI, and CloudFile Manager."),
    ("Live work includes CredZen, Ignisia '26, Ajinkya Jadhav Photography and FIFA 2026 Dashboard.", "Key projects include MediScan, Outreach OS, Quelvyn AI, and CloudFile Manager."),
    ("Live work includes CredZen, Ignisia &#x27;26, Ajinkya Jadhav Photography and FIFA World Cup 2026 Dashboard.", "Key projects include MediScan, Outreach OS, Quelvyn AI, and CloudFile Manager."),
    ("Live work includes CredZen, Ignisia '26, Ajinkya Jadhav Photography and FIFA World Cup 2026 Dashboard.", "Key projects include MediScan, Outreach OS, Quelvyn AI, and CloudFile Manager."),

    # Case study slugs & titles
    ('"slug":"rapid-crisis-response"', '"slug":"mediscan"'),
    ('\"slug\":\"rapid-crisis-response\"', '\"slug\":\"mediscan\"'),
    ('/work/rapid-crisis-response', '/work/mediscan'),
    ('Rapid-Crisis-Response', 'mediscan'),

    ('"slug":"credzen"', '"slug":"outreach-os"'),
    ('\"slug\":\"credzen\"', '\"slug\":\"outreach-os\"'),
    ('/work/credzen', '/work/outreach-os'),

    ('"slug":"mediq"', '"slug":"quelvyn-ai"'),
    ('\"slug\":\"mediq\"', '\"slug\":\"quelvyn-ai\"'),
    ('/work/mediq', '/work/quelvyn-ai'),

    ('"slug":"ajinkya-jadhav-photography"', '"slug":"cloudfile-manager"'),
    ('\"slug\":\"ajinkya-jadhav-photography\"', '\"slug\":\"cloudfile-manager\"'),
    ('/work/ajinkya-jadhav-photography', '/work/cloudfile-manager'),

    ('/work/awesome-dev-agents', '/work/mediscan'),
    ('"slug":"awesome-dev-agents"', '"slug":"mediscan"'),
    ('\"slug\":\"awesome-dev-agents\"', '\"slug\":\"mediscan\"'),

    ('/work/fifa-2026-dashboard', '/work/outreach-os'),
    ('"slug":"fifa-2026-dashboard"', '"slug":"outreach-os"'),
    ('\"slug\":\"fifa-2026-dashboard\"', '\"slug\":\"outreach-os\"'),

    ('/work/ignisia-26', '/work/quelvyn-ai'),
    ('"slug":"ignisia-26"', '"slug":"quelvyn-ai"'),
    ('\"slug\":\"ignisia-26\"', '\"slug\":\"quelvyn-ai\"'),

    ('/work/blucarbon', '/work/cloudfile-manager'),
    ('"slug":"blucarbon"', '"slug":"cloudfile-manager"'),
    ('\"slug\":\"blucarbon\"', '\"slug\":\"cloudfile-manager\"'),

    ('/work/siri', '/work/mediscan'),
    ('"slug":"siri"', '"slug":"mediscan"'),
    ('\"slug\":\"siri\"', '\"slug\":\"mediscan\"'),

    ('/work/sre-copilot', '/work/outreach-os'),
    ('"slug":"sre-copilot"', '"slug":"outreach-os"'),
    ('\"slug\":\"sre-copilot\"', '\"slug\":\"outreach-os\"'),

    ('https://github.com/cooked_guitarist', 'https://github.com/Anjan007-git'),
    ('https://www.instagram.com/cooked_guitarist/', 'https://www.instagram.com/Anjanp979694/'),
    ('https://instagram.com/cooked_guitarist', 'https://instagram.com/Anjanp979694'),
    ('Anjan-Dev', 'Anjan007-git')
]

for root, dirs, files in os.walk('cloned_site'):
    for f in files:
        if f.endswith(('.html', '.rsc', '.json', '.js', '.xml')):
            fp = os.path.join(root, f)
            try:
                with open(fp, 'r', encoding='utf-8', errors='ignore') as file:
                    content = file.read()
                
                original = content
                for old_val, new_val in REPLACEMENTS:
                    if old_val in content:
                        content = content.replace(old_val, new_val)
                
                if content != original:
                    with open(fp, 'w', encoding='utf-8') as file:
                        file.write(content)
                    print(f"Purged terms in: {fp}")
            except Exception as e:
                print(f"Error in {fp}: {e}")

print("Deep purge complete.")

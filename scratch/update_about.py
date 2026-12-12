import os

for fpath in ['cloned_site/about.html', 'cloned_site/about/index.html']:
    with open(fpath, 'r', encoding='utf-8') as f:
        c = f.read()

    # 1. Social & metadata links
    c = c.replace('https://github.com/Anjan-Dev', 'https://github.com/Anjan007-git')
    c = c.replace('https://leetcode.com/u/Anjan_dev', 'https://leetcode.com/u/Anjan007')
    c = c.replace('https://x.com/anjan_prajapati', 'https://x.com/AnjanXPrajapati')
    c = c.replace('https://www.linkedin.com/in/anjan-prajapati', 'https://linkedin.com/in/anjanprajapati')

    # 2. Schema
    c = c.replace('"alumniOf":{"@type":"CollegeOrUniversity","name":"MIT World Peace University"},"award":["Top 100 — Google Solution Challenge 2026"],', '"alumniOf":{"@type":"CollegeOrUniversity","name":"Shree LR Tiwari College of Engineering, Mumbai"},')
    c = c.replace('MIT World Peace University, Pune.', 'Shree LR Tiwari College of Engineering, Mumbai.')
    c = c.replace('MIT World Peace University', 'Shree LR Tiwari College of Engineering, Mumbai')
    c = c.replace('(TB\u00ae \u2014', '(AP\u00ae \u2014')
    c = c.replace('(TB® —', '(AP® —')

    # 3. FAQ replacements
    old_faq_who = "I'm studying for a B.Tech in Computer Science (AI and Data Science) at MIT World Peace University, Pune."
    new_faq_who = "I'm pursuing my Bachelor's Degree at Shree LR Tiwari College of Engineering, Mumbai."
    c = c.replace(old_faq_who, new_faq_who)

    old_faq_built = "Rapid Crisis Response was selected as a Top 100 project in the Google Solution Challenge 2026. AI emergency coordination for hospitality venues, from panic button to staff brief. Live work includes CredZen, Ignisia '26, Ajinkya Jadhav Photography and FIFA World Cup 2026 Dashboard. There are 10 case studies on the work page, each with the problem, the approach and the stack."
    new_faq_built = "Featured projects include MediScan, CloudFile Manager, Outreach OS, and Quelvyn AI. Case studies detail the problem statement, technical architecture, and implementation stack."
    c = c.replace(old_faq_built, new_faq_built)

    old_faq_exp = "Freelance developer, Nov 2024 – present. Web applications for clients, with API integrations and custom features: turning requirements into working software, designed and built end to end. AI intern at Stark Digital Media Services, Jun – Aug 2025. Built AI solutions including chatbots, hospital assistants, document verification and automation tools, using Python, FastAPI, LangChain, OCR, YOLO and Docker."
    new_faq_exp = "Experience includes roles as Lenovo Gen AI and Agentic System Engineering Intern & Artificial Intelligence Intern, IBM SkillsBuild AI and Cloud Technology Internship, Google Student Ambassador, Data Analyst Internship at Internship Studio, and freelance software engineering."
    c = c.replace(old_faq_exp, new_faq_exp)

    # 4. Off the screen pills
    c = c.replace('Electric guitar (open to band offers)', 'Open-source AI research')
    c = c.replace('Astrophotography', 'Cloud architecture & DevOps')
    c = c.replace('Books on technology, philosophy and science fiction', 'Hackathons & competitive coding')

    # 5. Education block
    c = c.replace('B.Tech, Computer Science (AI and Data Science)', "Bachelor's Degree")
    c = c.replace('B.Tech in Computer Science (AI and Data Science)', "Bachelor's Degree")
    c = c.replace('2023 \u2013 2029', 'Active')
    c = c.replace('2023 – 2029', 'Active')

    # 6. Experience block: Stark Digital
    c = c.replace('AI intern at Stark Digital Media Services, Jun – Aug 2025.', 'Intern at Lenovo Gen AI & Agentic Systems.')
    c = c.replace('Stark Digital Media Services', 'Lenovo')
    c = c.replace('https://www.starkdigital.net', 'https://github.com/Anjan007-git')

    # 7. Resume link
    c = c.replace('download="" href="/anjan-prajapati-cv.pdf"', 'href="#resume-available-on-request" title="Resume available on request"')
    c = c.replace('Download resume', 'Resume (On Request)')

    with open(fpath, 'w', encoding='utf-8') as f:
        f.write(c)
    print("Updated", fpath)

# Also update about.rsc
with open('cloned_site/about.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

rsc = rsc.replace('https://github.com/Anjan-Dev', 'https://github.com/Anjan007-git')
rsc = rsc.replace('https://leetcode.com/u/Anjan_dev', 'https://leetcode.com/u/Anjan007')
rsc = rsc.replace('https://x.com/anjan_prajapati', 'https://x.com/AnjanXPrajapati')
rsc = rsc.replace('https://www.linkedin.com/in/anjan-prajapati', 'https://linkedin.com/in/anjanprajapati')
rsc = rsc.replace('MIT World Peace University, Pune.', 'Shree LR Tiwari College of Engineering, Mumbai.')
rsc = rsc.replace('MIT World Peace University', 'Shree LR Tiwari College of Engineering, Mumbai')
rsc = rsc.replace('B.Tech, Computer Science (AI and Data Science)', "Bachelor's Degree")
rsc = rsc.replace('B.Tech in Computer Science (AI and Data Science)', "Bachelor's Degree")
rsc = rsc.replace('2023 \u2013 2029', 'Active')
rsc = rsc.replace('2023 – 2029', 'Active')
rsc = rsc.replace('Stark Digital Media Services', 'Lenovo')
rsc = rsc.replace('https://www.starkdigital.net', 'https://github.com/Anjan007-git')
rsc = rsc.replace('Electric guitar (open to band offers)', 'Open-source AI research')
rsc = rsc.replace('Astrophotography', 'Cloud architecture & DevOps')
rsc = rsc.replace('Books on technology, philosophy and science fiction', 'Hackathons & competitive coding')
rsc = rsc.replace('(TB® —', '(AP® —')
rsc = rsc.replace('(TB\u00ae \u2014', '(AP\u00ae \u2014')
rsc = rsc.replace('/anjan-prajapati-cv.pdf', '#resume-available-on-request')
rsc = rsc.replace('Download resume', 'Resume (On Request)')
rsc = rsc.replace('"award":["Top 100 — Google Solution Challenge 2026"],', '')

with open('cloned_site/about.rsc', 'w', encoding='utf-8') as f:
    f.write(rsc)
print("Updated cloned_site/about.rsc")

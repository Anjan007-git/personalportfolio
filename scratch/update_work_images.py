def replace_work_images(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()

    # MediScan image
    html = html.replace('%2Fmockups-projects%2Fnew%2FChatGPT%2520Image%252011%2520Oct%25202026%252C%252018_35_02.png', '%2Fmockups-projects%2Fmediscan-cover.png')
    html = html.replace('/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_35_02.png', '/mockups-projects/mediscan-cover.png')
    html = html.replace('The Emergency Core operations dashboard, with incident counts, two active alerts and their AI situation briefs', 'MediScan medicine analyzer dashboard and drug interaction view')

    # Outreach OS image
    html = html.replace('%2Fmockups-projects%2Fnew%2FChatGPT%2520Image%252011%2520Oct%25202026%252C%252018_28_16.png', '%2Fmockups-projects%2Foutreach-cover.png')
    html = html.replace('/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_28_16.png', '/mockups-projects/outreach-cover.png')
    html = html.replace('The CredZen landing page on a desktop monitor, with a phone showing a credit score of 730', 'Outreach OS campaign pipeline and email automation dashboard')

    # Quelvyn AI image
    html = html.replace('%2Fmockups-projects%2Fnew%2FChatGPT%2520Image%252011%2520Oct%25202026%252C%252018_35_46.png', '%2Fmockups-projects%2Fquelvyn-cover.png')
    html = html.replace('/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_35_46.png', '/mockups-projects/quelvyn-cover.png')
    html = html.replace('The MediQ landing page on a desktop monitor, with a phone in front showing the patient home screen', 'Quelvyn AI multi-agent orchestration architecture')

    # CloudFile Manager image
    html = html.replace('%2Fmockups-projects%2Fnew%2FChatGPT%2520Image%252011%2520Oct%25202026%252C%252018_24_05.png', '%2Fmockups-projects%2Fcloudfile-cover.png')
    html = html.replace('/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_24_05.png', '/mockups-projects/cloudfile-cover.png')
    html = html.replace('The Ignisia AI Hackathon home page, with the engineering badge, a countdown and a Register Now button over a violet glass backdrop', 'CloudFile Manager cloud asset explorer and file upload dashboard')

    with open(filepath, 'w', encoding='utf-8', newline='\n') as f:
        f.write(html)
    print(f"Updated images in {filepath}")

replace_work_images('cloned_site/work.html')
replace_work_images('cloned_site/work/index.html')

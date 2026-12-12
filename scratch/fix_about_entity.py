new_q4 = "I have built and shipped practical applications across healthcare, automation, agentic systems, and cloud storage. Projects include MediScan (medicine analysis web app), Outreach OS (email outreach automation with Gemini AI), Quelvyn AI (multi-agent orchestration framework), and CloudFile Manager (cloud storage & digital asset management). Case studies are detailed on the work page, each with the problem, approach, and tech stack."

def clean_html_q4(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()

    old_q4_entity = "Rapid Crisis Response was selected as a Top 100 project in the Google Solution Challenge 2026. AI emergency coordination for hospitality venues, from panic button to staff brief. Live work includes CredZen, Ignisia &#x27;26, Ajinkya Jadhav Photography and FIFA World Cup 2026 Dashboard. There are 10 case studies on the work page, each with the problem, the approach and the stack."
    html = html.replace(old_q4_entity, new_q4)

    with open(filepath, 'w', encoding='utf-8', newline='\n') as f:
        f.write(html)
    print(f"Cleaned {filepath}")

clean_html_q4('cloned_site/about.html')
clean_html_q4('cloned_site/about/index.html')

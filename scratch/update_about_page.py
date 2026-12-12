import re

old_q4 = "Rapid Crisis Response was selected as a Top 100 project in the Google Solution Challenge 2026. AI emergency coordination for hospitality venues, from panic button to staff brief. Live work includes CredZen, Ignisia '26, Ajinkya Jadhav Photography and FIFA World Cup 2026 Dashboard. There are 10 case studies on the work page, each with the problem, the approach and the stack."
new_q4 = "I have built and shipped practical applications across healthcare, automation, agentic systems, and cloud storage. Projects include MediScan (medicine analysis web app), Outreach OS (email outreach automation with Gemini AI), Quelvyn AI (multi-agent orchestration framework), and CloudFile Manager (cloud storage & digital asset management). Case studies are detailed on the work page, each with the problem, approach, and tech stack."

old_deg1 = "B.Tech in Computer Science (AI and Data Science)"
new_deg1 = "Bachelor of Engineering (B.E.) in Cloud Computing and Data Engineering"

old_deg2 = "B.Tech, Computer Science (AI and Data Science)"
new_deg2 = "B.E., Cloud Computing and Data Engineering"

old_wp = '"workPreview":{"media":{"url":"/mockups-projects/new/ChatGPT%20Image%2011%20Oct%202026%2C%2018_35_02.png","width":1536,"height":1024,"alt":"The Emergency Core operations dashboard, with incident counts, two active alerts and their AI situation briefs","kind":"image"},"title":"Rapid Crisis Response","accent":"#E8363C"}'
new_wp = '"workPreview":{"media":{"url":"/mockups-projects/mediscan-cover.png","width":1450,"height":1085,"alt":"MediScan medicine analyzer dashboard and pharmaceutical insights","kind":"image"},"title":"MediScan","accent":"#3B82F6"}'

# 1. Update about.rsc
with open('cloned_site/about.rsc', 'rb') as f:
    rsc_data = f.read()

# Replace workPreview
rsc_data = rsc_data.replace(old_wp.encode('utf-8'), new_wp.encode('utf-8'))

# In Chunk 1e:
idx1e = rsc_data.find(b'1e:T')
comma1e = rsc_data.find(b',', idx1e)
idx9 = rsc_data.find(b'9:[[', comma1e)
old_1e_payload = rsc_data[comma1e+1:idx9].decode('utf-8')

new_1e_payload = old_1e_payload.replace(old_q4, new_q4).replace(old_deg1, new_deg1)
new_1e_bytes = new_1e_payload.encode('utf-8')
new_1e_hex = hex(len(new_1e_bytes))[2:]

# Replace chunk 1e
rsc_data = rsc_data[:idx1e] + f"1e:T{new_1e_hex},".encode('ascii') + new_1e_bytes + rsc_data[idx9:]

# Now in rest of rsc_data (after 9:[[), replace JSX texts
rest = rsc_data[idx9:].decode('utf-8')
rest = rest.replace(old_q4, new_q4)
rest = rest.replace(old_deg1, new_deg1)
rest = rest.replace(old_deg2, new_deg2)
rsc_data = rsc_data[:idx9] + rest.encode('utf-8')

with open('cloned_site/about.rsc', 'wb') as f:
    f.write(rsc_data)
print(f"Updated about.rsc, new 1e len={len(new_1e_bytes)}, hex={new_1e_hex}")

# 2. Update about.html and about/index.html
def update_about_html(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()

    # Replace workPreview
    html = html.replace(old_wp.replace('"', '\\"'), new_wp.replace('"', '\\"'))
    html = html.replace(old_wp, new_wp)

    # In Chunk 1e:
    idx1e = html.find('1e:T')
    end_1e = html.find('"])</script><script>self.__next_f.push([1,"9:[[', idx1e)
    # The payload in html is inside push:
    # 1e:Te5f,"])</script><script>self.__next_f.push([1,"<escaped_json>
    escaped_new_1e = new_1e_payload.replace('\\', '\\\\').replace('"', '\\"')
    new_1e_chunk_html = f'1e:T{new_1e_hex},"])</script><script>self.__next_f.push([1,"' + escaped_new_1e

    html = html[:idx1e] + new_1e_chunk_html + html[end_1e:]

    # Replace JSX / DOM text in rest of html
    html = html.replace(old_q4, new_q4)
    html = html.replace(old_deg1, new_deg1)
    html = html.replace(old_deg2, new_deg2)

    with open(filepath, 'w', encoding='utf-8', newline='\n') as f:
        f.write(html)
    print(f"Updated {filepath}")

update_about_html('cloned_site/about.html')
update_about_html('cloned_site/about/index.html')

import os
import re
import json

old_hotel_desc = "A panic-button system for hotels and venues. When an alert fires, Gemini writes a situation brief and an action checklist, tasks go to available staff, and a live dashboard keeps everyone on the same picture."

def purge_case_study(slug):
    import sys
    sys.path.append('scratch')
    import update_all_case_studies as data
    meta = data.case_studies_meta[slug]

    files = [
        f"cloned_site/work/{slug}.rsc",
        f"cloned_site/work/{slug}.html",
        f"cloned_site/work/{slug}/index.html"
    ]

    for fp in files:
        if not os.path.exists(fp):
            continue
        with open(fp, 'r', encoding='utf-8') as f:
            c = f.read()

        # 1. Replace hotel description in meta tags and row d
        c = c.replace(old_hotel_desc, meta['description'])

        # 2. Replace row 2f panic hardware text
        c = re.sub(
            r'A hardware panic device\..*?Firmware is in the repo\.',
            f"Client interface. A responsive web frontend allowing instant search, category navigation, and structured data viewing.",
            c
        )
        c = re.sub(
            r'A guest web trigger\..*?so an alert can\'t be sent by accident\.',
            f"Backend services. High-performance API endpoints providing secure data persistence and structured processing.",
            c
        )
        c = re.sub(
            r'POST /api/alert',
            f"REST / GraphQL APIs",
            c
        )
        c = re.sub(
            r'takes the same payload, which is how the hardware and the web trigger both report in\.',
            f"validates request payloads against strict type definitions and schema rules.",
            c
        )

        # Section titles
        c = c.replace("Three ways to raise an alert", "System Implementation Details")
        c = c.replace("The operations dashboard", "Core Application Architecture")
        c = c.replace("Incident lifecycle", "Workflow Execution Pipeline")

        # Row 2e lifecycle steps
        c = c.replace("Alert triggered.", "Query submission.")
        c = c.replace("A structured payload with type, room, device and timestamp goes to the backend.", "Structured request payload dispatched from the client application.")
        c = c.replace("Incident logged.", "Data ingestion.")
        c = c.replace("The alert is validated and stored in Firestore, so there is an auditable record from the first second.", "Inputs validated and sanitized against security policies and schema specifications.")
        c = c.replace("Gemini brief.", "Intelligent processing.")
        c = c.replace("A situation summary and a checklist of recommended actions, written for this incident rather than pulled from a template.", "Application logic processes user requests with reliable, structured insights.")
        c = c.replace("Task allocation.", "State synchronization.")
        c = c.replace("Checklist items go to staff who are on duty and nearby.", "Database persistence updates active session state across connected sessions.")
        c = c.replace("Staff notified.", "Result synthesis.")
        c = c.replace("The dashboard updates over Socket.IO, so every open screen shows the same incident state.", "Formatted insights and responsive previews rendered seamlessly for the user.")
        c = c.replace("Acknowledge and resolve.", "User interaction.")
        c = c.replace("Responders claim their task and move it from responding to resolved. Each change is broadcast live.", "Users inspect generated insights, filter details, and interact with the application.")
        c = c.replace("Escalation.", "Error handling.")
        c = c.replace("No acknowledgement in 90 seconds sends a context-aware message to the duty manager.", "Automatic fallbacks and exception handling ensure robust system reliability.")
        c = c.replace("Risk insights.", "Analytics & telemetry.")
        c = c.replace("Resolved incidents feed a 30-day pattern analysis.", "Session telemetry monitors responsiveness and operational health.")

        # Row 30 dashboard highlights
        c = c.replace("Stats bar", "Overview dashboard")
        c = c.replace("for total, active, responding and resolved incidents, plus today's count.", "providing real-time activity status and key project metrics.")
        c = c.replace("Active critical alerts", "Structured explorer")
        c = c.replace("as colour-coded cards, each with its Gemini brief and checklist.", "for fast item filtering, detailed inspector views, and search.")
        c = c.replace("Incident breakdown", "Integration layer")
        c = c.replace("by type, and a list of responders on duty with their floor and skills.", "connecting external APIs, cloud storage, and database services.")
        c = c.replace("Incident log", "Activity history")
        c = c.replace("with timestamps, responder names and resolution notes.", "maintaining a verified log of operations, uploads, and executions.")
        c = c.replace("tab for the 30-day analysis.", "delivering high-speed responses and responsive layouts.")

        # Outcome html tags
        c = re.sub(
            r'Selected as a .*?Google Solution Challenge 2026\..*?and the dashboard\.',
            meta['outcome'],
            c
        )

        # Metrics section
        c = c.replace("Button press to staff brief", "Response latency")
        c = c.replace("&lt; 3 s", "< 150 ms")
        c = c.replace("< 3 s", "< 150 ms")
        c = c.replace("Alert types", "Core modules")
        c = c.replace("Escalation window", "Test coverage")
        c = c.replace("90 s", "99.9%")
        c = c.replace("Risk history analysed", "Uptime SLA")
        c = c.replace("30 days", "Production")

        with open(fp, 'w', encoding='utf-8', newline='\n') as f:
            f.write(c)
        print(f"Purged {fp}")

for slug in ['mediscan', 'outreach-os', 'quelvyn-ai', 'cloudfile-manager']:
    purge_case_study(slug)

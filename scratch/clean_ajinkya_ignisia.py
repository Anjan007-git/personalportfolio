import os

REPLACEMENTS = [
    ('ajinkyajadhav.co.in', 'anjanprajapati.vercel.app'),
    ('The Ignisia AI Hackathon home page, with the Shree LR Tiwari College of Engineering badge, a countdown and a Register Now button over a violet glass background',
     'The MediScan platform interface showing diagnostic scan analysis, segmentation overlays, and clinical reports'),
    ('The Ignisia AI Hackathon home page, with the engineering badge, a countdown and a Register Now button over a violet glass background',
     'The MediScan platform interface showing diagnostic scan analysis, segmentation overlays, and clinical reports'),
    ('The Ignisia AI Hackathon home page, with the MIT-WPU badge, a countdown and a Register Now button over a violet glass background',
     'The MediScan platform interface showing diagnostic scan analysis, segmentation overlays, and clinical reports'),
    ("Ignisia is an engineering flagship national-level AI hackathon: a 24-hour, on-campus build sprint with a prize pool of over ₹1,00,000.",
     "MediScan is an AI-powered diagnostic imaging platform designed to automate clinical anomaly detection and streamline reporting workflows."),
    ("Ignisia '26", "Quelvyn AI"),
    ('Ignisia', 'Quelvyn AI')
]

for root, dirs, files in os.walk('cloned_site'):
    for f in files:
        if f.endswith(('.html', '.rsc', '.json')):
            fp = os.path.join(root, f)
            with open(fp, 'r', encoding='utf-8', errors='ignore') as file:
                txt = file.read()
            orig = txt
            for o, n in REPLACEMENTS:
                if o in txt:
                    txt = txt.replace(o, n)
            if txt != orig:
                with open(fp, 'w', encoding='utf-8') as file:
                    file.write(txt)
                print(f"Replaced in {fp}")

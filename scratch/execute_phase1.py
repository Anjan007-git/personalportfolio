import os
import re
import shutil
import json

SITE_DIR = os.path.abspath('cloned_site')

print("Starting Phase 1 Execution...")

# ==============================================================================
# STEP 4: QUARANTINE / REMOVE ORIGINAL RESUME PDF
# ==============================================================================
cv_path = os.path.join(SITE_DIR, 'anjan-prajapati-cv.pdf')
if os.path.exists(cv_path):
    # Overwrite with empty file or remove to prevent serving Tanish's resume
    os.remove(cv_path)
    print("Removed original resume PDF:", cv_path)

# ==============================================================================
# STEP 5: UPDATE 2014-cfe33229f2a65517.js (Keypad, social links, location)
# ==============================================================================
chunk_2014 = os.path.join(SITE_DIR, '_next', 'static', 'chunks', '2014-cfe33229f2a65517.js')
if os.path.exists(chunk_2014):
    with open(chunk_2014, 'r', encoding='utf-8') as f:
        c = f.read()

    # Replace cooked_guitarist
    c = c.replace('https://www.instagram.com/cooked_guitarist/', 'https://instagram.com/Anjanp979694')
    c = c.replace('https://instagram.com/cooked_guitarist', 'https://instagram.com/Anjanp979694')
    c = c.replace('cooked_guitarist', 'Anjanp979694')
    
    # Replace old handles
    c = c.replace('https://github.com/Anjan-Dev', 'https://github.com/Anjan007-git')
    c = c.replace('https://leetcode.com/u/Anjan_dev', 'https://leetcode.com/u/Anjan007')
    c = c.replace('https://x.com/anjan_prajapati', 'https://x.com/AnjanXPrajapati')
    c = c.replace('https://www.linkedin.com/in/anjan-prajapati', 'https://linkedin.com/in/anjanprajapati')
    c = c.replace('MIT World Peace University', 'Shree LR Tiwari College of Engineering')
    c = c.replace('MIT-WPU', 'SLRTCE')
    c = c.replace('Pune', 'Mumbai')

    with open(chunk_2014, 'w', encoding='utf-8') as f:
        f.write(c)
    print("Updated 2014-cfe33229f2a65517.js")

print("Step 4 & 5 initial updates complete.")

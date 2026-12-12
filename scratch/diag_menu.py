import http.server
import socketserver
import threading
import json
import os
from playwright.sync_api import sync_playwright

os.chdir(r"c:\Users\anjan\Downloads\bhavsar project")

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory="cloned_site", **kwargs)
    def log_message(self, format, *args):
        pass

httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
port = httpd.server_address[1]
t = threading.Thread(target=httpd.serve_forever, daemon=True)
t.start()

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(f"http://127.0.0.1:{port}/", wait_until="networkidle")
    page.wait_for_timeout(500)

    # Open menu
    page.click('#site-menu button[aria-controls="site-menu"]')
    page.wait_for_timeout(700)

    open_info = page.evaluate("""() => {
      const el = document.getElementById('site-menu');
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        rect: { x: r.x, y: r.y, w: r.width, h: r.height },
        inlineStyle: el.getAttribute('style'),
        computedBR: cs.borderRadius,
        computedTransform: cs.transform,
        overflow: cs.overflow
      };
    }""")
    print("OPEN:", json.dumps(open_info))

    # Sample rAF during closing
    page.evaluate("""() => {
      window.__samples = [];
      const start = performance.now();
      function tick() {
        const el = document.getElementById('site-menu');
        const cs = el ? getComputedStyle(el) : null;
        const r = el ? el.getBoundingClientRect() : null;
        window.__samples.push({
          t: Math.round(performance.now() - start),
          inlineBR: el ? el.style.borderRadius : null,
          inlineTransform: el ? el.style.transform : null,
          computedBR: cs ? cs.borderRadius : null,
          rect: r ? { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } : null
        });
        if (performance.now() - start < 500) requestAnimationFrame(tick);
      }
      window.__startSampler = () => requestAnimationFrame(tick);
    }""")

    page.evaluate("""() => {
      window.__startSampler();
      const btns = [...document.querySelectorAll('#site-menu button')];
      const closeBtn = btns.find(b => /close/i.test(b.getAttribute('aria-label') || b.textContent || '')) || btns[0];
      closeBtn.click();
    }""")

    page.wait_for_timeout(40)
    page.screenshot(path="scratch/diag_close_40ms.png")
    page.wait_for_timeout(80)
    page.screenshot(path="scratch/diag_close_120ms.png")
    page.wait_for_timeout(120)
    page.screenshot(path="scratch/diag_close_240ms.png")
    page.wait_for_timeout(350)

    samples = page.evaluate("() => window.__samples")
    print("CLOSE SAMPLES:")
    for s in samples[:18]:
        print(json.dumps(s))
    print("Errors:", errors)
    browser.close()
httpd.shutdown()

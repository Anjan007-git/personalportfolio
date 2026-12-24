const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");

const BASE = "http://localhost:3099";
const OUT = "C:/Users/anjan/.gemini/antigravity/brain/13a703ea-d00e-48cc-ba90-6c8a238c1d9c/scratch";
fs.mkdirSync(OUT, { recursive: true });

const SERVICE_SLUGS = [
  ["3d-web-development", "3D Web Development"],
  ["immersive-digital-experiences", "Immersive Digital Experiences"],
  ["creative-frontend-engineering", "Creative Frontend Engineering"],
  ["ai-agent-systems", "AI Agent Systems"],
  ["intelligent-workflow-automation", "Intelligent Workflow Automation"],
  ["interactive-product-experiences", "Interactive Product Experiences"],
  ["webgl-spatial-experiences", "WebGL Spatial Experiences"],
  ["digital-experience-engineering", "Digital Experience Engineering"],
];

(async () => {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--enable-webgl", "--use-gl=angle", "--use-angle=swiftshader-webgl", "--enable-unsafe-swiftshader"],
  });
  const errors = [];

  try {
    const page = await browser.newPage();
    page.on("pageerror", (e) => {
      if (!e.message.includes("#418")) errors.push(`PAGEERROR: ${e.message}`);
    });
    page.on("console", (m) => {
      if (m.type() === "error") {
        const txt = m.text();
        if (!txt.includes("favicon") && !txt.includes("_vercel") && !txt.includes("#418")) errors.push(`CONSOLE: ${txt}`);
      }
    });

    // 1. Homepage Services check
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(BASE + "/", { waitUntil: "networkidle2", timeout: 30000 });
    await page.waitForSelector("#services-arc", { timeout: 10000 });
    await page.evaluate(() => document.getElementById("services-arc").scrollIntoView({ behavior: "instant", block: "start" }));
    await new Promise((r) => setTimeout(r, 1100));

    const homeCheck = await page.evaluate(() => {
      const sec = document.getElementById("services-arc");
      const cursor = sec.querySelector("[data-cursor]");
      const cs = getComputedStyle(cursor);
      const heading = sec.querySelector(".services-arc-heading")?.textContent?.trim();
      const subtitle = sec.querySelector(".services-arc-subtitle");
      const hint = sec.querySelector(".services-arc-hint");
      const eyebrow = sec.querySelector(".services-arc-eyebrow");
      const allLink = sec.querySelector(".services-arc-all-link")?.textContent?.trim();
      const workSec = document.getElementById("work");
      const gapPx = workSec ? Math.round(workSec.getBoundingClientRect().top - sec.getBoundingClientRect().bottom) : null;
      return {
        heading,
        hasSubtitle: !!subtitle,
        hasHint: !!hint,
        hasEyebrow: !!eyebrow,
        allLink,
        cursorText: cursor.textContent.trim(),
        cursorBg: cs.backgroundColor,
        cursorColor: cs.color,
        webgl: document.getElementById("services-arc-canvas").getAttribute("data-webgl"),
        gapPx,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    console.log("HOME_CHECK:", JSON.stringify(homeCheck));
    await page.screenshot({ path: path.join(OUT, "fix-home-services-desktop.png") });

    // 2. Test wheel scrolling (1 gesture = 1 step, forward and reverse)
    const paneCenter = await page.$eval("#services-arc-canvas", (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    await page.mouse.move(paneCenter.x, paneCenter.y);
    await new Promise((r) => setTimeout(r, 250));
    const hoverOpacity = await page.$eval("#services-arc [data-cursor]", (el) => Number(getComputedStyle(el).opacity));
    console.log("HOVER_OPACITY:", hoverOpacity);

    // Move to index 1 via Next, then wheel forward to 2, wheel back to 1
    await page.click("[data-arc-next]");
    await new Promise((r) => setTimeout(r, 700));
    const idxAfterNext = await page.evaluate(() => window.__arcGallery.activeIndex);
    await page.mouse.wheel({ deltaY: 120 });
    await new Promise((r) => setTimeout(r, 700));
    const idxAfterWheelDown = await page.evaluate(() => window.__arcGallery.activeIndex);
    await page.mouse.wheel({ deltaY: -120 });
    await new Promise((r) => setTimeout(r, 700));
    const idxAfterWheelUp = await page.evaluate(() => window.__arcGallery.activeIndex);
    console.log("WHEEL_CHECK:", JSON.stringify({ idxAfterNext, idxAfterWheelDown, idxAfterWheelUp }));

    // 3. Check ALL 8 service detail pages: no navbar, correct preselected service, visible buttons
    for (const [slug, title] of SERVICE_SLUGS) {
      await page.goto(`${BASE}/services/${slug}`, { waitUntil: "networkidle2", timeout: 25000 });
      const res = await page.evaluate(() => {
        const hasNavbar = !!document.querySelector(".svc-head");
        const h1 = document.querySelector("h1")?.textContent?.trim();
        const form = document.getElementById("svc-inquiry-form");
        const formService = form?.getAttribute("data-service-title");
        const btnPrimary = document.querySelector(".svc-cta a.svc-btn-primary");
        const btnSecondary = document.querySelector(".svc-cta a.svc-btn-secondary");
        const pStyle = btnPrimary ? getComputedStyle(btnPrimary) : null;
        const sStyle = btnSecondary ? getComputedStyle(btnSecondary) : null;
        const heroImgOk = !!document.querySelector(".svc-hero-media img")?.naturalWidth;
        return {
          hasNavbar,
          h1,
          formService,
          primaryColors: pStyle ? `${pStyle.color} on ${pStyle.backgroundColor}` : "MISSING",
          secondaryColors: sStyle ? `${sStyle.color} on ${sStyle.backgroundColor}` : "MISSING",
          heroImgOk,
        };
      });
      const ok = !res.hasNavbar && res.h1 === title && res.formService === title && res.heroImgOk && res.primaryColors === "rgb(255, 255, 255) on rgb(10, 10, 10)";
      console.log(`${ok ? "PASS" : "FAIL"} /services/${slug}`, JSON.stringify(res));
    }

    // 4. Test validation + submission payload + honest backend-not-connected message on immersive-digital-experiences
    await page.goto(`${BASE}/services/immersive-digital-experiences`, { waitUntil: "networkidle2", timeout: 25000 });
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(OUT, "fix-detail-desktop.png") });

    // Submit empty -> expect validation error
    await page.evaluate(() => document.getElementById("project-inquiry").scrollIntoView({ behavior: "instant" }));
    await page.click('#svc-inquiry-form button[type="submit"]');
    const emptyErr = await page.$eval('[data-error-for="fullName"]', (el) => el.textContent.trim());
    console.log("VALIDATION_EMPTY_NAME:", emptyErr);

    // Fill valid data & submit
    await page.type("#svc-fullName", "Aarav Mehta");
    await page.type("#svc-email", "aarav@example.com");
    await page.type("#svc-company", "Studio North");
    await page.type("#svc-description", "Interactive product showcase with subtle WebGL depth and smooth transitions.");
    await page.click('#svc-inquiry-form input[value="Interactive website"]');
    await page.select("#svc-budget", "₹50,000–₹1,00,000");
    await page.select("#svc-timeline", "Within 1–2 months");
    await page.click('#svc-inquiry-form button[type="submit"]');
    await new Promise((r) => setTimeout(r, 450));

    const formResult = await page.evaluate(() => ({
      statusVisible: !document.getElementById("svc-inquiry-status").hidden,
      statusText: document.getElementById("svc-inquiry-status").textContent.slice(0, 180),
      payload: window.__lastServiceInquiry,
    }));
    console.log("FORM_SUBMIT_RESULT:", JSON.stringify(formResult));
    await page.screenshot({ path: path.join(OUT, "fix-inquiry-form-desktop.png") });

    // 5. Mobile 390x844 overflow check
    await page.setViewport({ width: 390, height: 844 });
    await new Promise((r) => setTimeout(r, 350));
    const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    console.log("MOBILE_DETAIL_OVERFLOW:", mobileOverflow);
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 250));
    await page.screenshot({ path: path.join(OUT, "fix-detail-mobile.png") });

    // 6. Test closing back to homepage Services
    await page.setViewport({ width: 1440, height: 900 });
    await page.click(".svc-back-pill[data-svc-close]");
    await page.waitForNavigation({ waitUntil: "networkidle2", timeout: 15000 });
    await new Promise((r) => setTimeout(r, 500));
    console.log("CLOSE_URL:", page.url());

    console.log("SERVICES_ERRORS_COUNT:", errors.length);
    if (errors.length) console.log("SERVICES_ERRORS:", errors);
  } finally {
    await browser.close();
  }
})();

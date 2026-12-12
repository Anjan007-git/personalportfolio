const puppeteer = require('puppeteer');
const path = require('path');

const resumeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #111;
    margin: 40px auto;
    max-width: 800px;
    line-height: 1.45;
    font-size: 13.5px;
  }
  h1 {
    font-size: 24px;
    text-align: center;
    margin: 0 0 4px 0;
    letter-spacing: 0.5px;
    font-weight: 700;
  }
  .contact-bar {
    text-align: center;
    font-size: 12px;
    color: #444;
    margin-bottom: 20px;
  }
  .contact-bar a {
    color: #111;
    text-decoration: none;
  }
  h2 {
    font-size: 13.5px;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    border-bottom: 1px solid #222;
    padding-bottom: 2px;
    margin: 16px 0 8px 0;
    font-weight: 700;
  }
  p {
    margin: 4px 0;
  }
  ul {
    margin: 4px 0 10px 0;
    padding-left: 20px;
  }
  li {
    margin-bottom: 3px;
  }
  .item-header {
    display: flex;
    justify-content: space-between;
    font-weight: 700;
  }
  .item-sub {
    display: flex;
    justify-content: space-between;
    font-style: italic;
    font-size: 12.5px;
    color: #333;
    margin-bottom: 3px;
  }
  .skills-list p {
    margin: 3px 0;
  }
</style>
</head>
<body>

<h1>ANJAN PRAJAPATI</h1>
<div class="contact-bar">
  Mumbai, Maharashtra, India &nbsp;|&nbsp;
  <a href="mailto:anjanp93722@gmail.com">anjanp93722@gmail.com</a> &nbsp;|&nbsp;
  <a href="https://linkedin.com/in/anjan-prajapati">linkedin.com/in/anjan-prajapati</a> &nbsp;|&nbsp;
  <a href="https://github.com/Anjan007-git">github.com/Anjan007-git</a>
</div>

<h2>Professional Summary</h2>
<p>
  Aspiring Cloud and Data Engineer with hands-on experience in full-stack web development, data analytics, and cloud technologies. Proficient in Python, JavaScript, React.js, AWS, and Power BI. Demonstrated ability to design scalable web applications and deliver data-driven insights through interactive dashboards. Passionate about building practical, industry-ready solutions across software engineering, agentic systems, and cloud infrastructure.
</p>

<h2>Education</h2>
<div class="item-header">
  <span>Bachelor of Engineering — Cloud Computing and Data Engineering</span>
  <span>2025 – 2029</span>
</div>
<div class="item-sub">
  <span>Shree L.R. Tiwari College of Engineering, University of Mumbai</span>
  <span>CGPA: 7.7 / 10</span>
</div>

<div class="item-header" style="margin-top: 8px;">
  <span>Higher Secondary Certificate (HSC) — Computer Science</span>
  <span>June 2023 – February 2025</span>
</div>
<div class="item-sub">
  <span>Pre-University Education</span>
  <span>Mumbai, India</span>
</div>

<h2>Experience</h2>
<div class="item-header">
  <span>Gen AI and Agentic System Engineering Intern &amp; Artificial Intelligence Intern</span>
  <span>June 2025 – August 2025</span>
</div>
<div class="item-sub">
  <span>Lenovo</span>
  <span>Offered / Confirmed Internship</span>
</div>
<ul>
  <li>Confirmed internship program focused on generative AI architectures, agentic system engineering, and LLM orchestration.</li>
</ul>

<div class="item-header" style="margin-top: 8px;">
  <span>Data Analyst Intern</span>
  <span>January 2026 – April 2026</span>
</div>
<div class="item-sub">
  <span>Internship Studio</span>
  <span>Remote</span>
</div>
<ul>
  <li>Designed and developed interactive Power BI dashboards to monitor and visualize key business performance metrics, enabling data-driven decision-making.</li>
  <li>Built and optimized data models to improve reporting accuracy, reducing data inconsistencies by streamlining data pipelines.</li>
  <li>Prepared structured analytical reports communicating actionable insights to stakeholders supporting operational strategy.</li>
</ul>

<h2>Projects</h2>
<div class="item-header">
  <span>MediScan — Medicine Analyzer Web Application</span>
  <span>2025 – 2026</span>
</div>
<div class="item-sub">
  <span>TypeScript, React, Vite, Tailwind CSS, Shadcn UI, Supabase</span>
  <span><a href="https://github.com/Anjan007-git/mediscan">github.com/Anjan007-git/mediscan</a></span>
</div>
<ul>
  <li>Developed a responsive web application designed to analyze medicines and retrieve indications, dosage, composition, precautions, and contraindications.</li>
  <li>Designed a clean, accessible interface with structured pharmaceutical insights and safety guidelines.</li>
</ul>

<div class="item-header" style="margin-top: 8px;">
  <span>Outreach OS — Email Outreach &amp; Automation Platform</span>
  <span>2025 – 2026</span>
</div>
<div class="item-sub">
  <span>TypeScript, React, Express, Node.js, Vite, Gmail API, Google Gemini AI</span>
  <span><a href="https://github.com/Anjan007-git/OutreachOS">github.com/Anjan007-git/OutreachOS</a></span>
</div>
<ul>
  <li>Built an email outreach platform integrating with authorized Gmail accounts to manage contact lists, automated dispatch scheduling, and Gemini AI copy assistance.</li>
</ul>

<div class="item-header" style="margin-top: 8px;">
  <span>CloudFile Manager — Cloud Storage &amp; Asset Management</span>
  <span>2025 – 2026</span>
</div>
<div class="item-sub">
  <span>TypeScript, React, Node.js, Express, Vite, Firebase, Google AI Studio</span>
  <span><a href="https://github.com/Anjan007-git/Cloudfilemanager">github.com/Anjan007-git/Cloudfilemanager</a></span>
</div>
<ul>
  <li>Engineered a centralized cloud file management web application featuring folder hierarchies, upload pipelines, and Firestore metadata indexing.</li>
</ul>

<h2>Technical Skills</h2>
<div class="skills-list">
  <p><strong>Languages:</strong> C, C++, Python, JavaScript, TypeScript, SQL</p>
  <p><strong>Web &amp; Frameworks:</strong> HTML5, CSS3, React.js, Next.js, Node.js, Express, Vite, Tailwind CSS</p>
  <p><strong>Cloud, Databases &amp; DevOps:</strong> AWS (EC2, S3, IAM), Firebase, Supabase, MySQL, Docker, Git, Linux</p>
  <p><strong>Data &amp; AI:</strong> Power BI, Data Modeling, Dashboard Design, Agentic Systems, Prompt Engineering, Gemini AI</p>
</div>

</body>
</html>`;

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setContent(resumeHtml, { waitUntil: 'networkidle0' });
  const outPath = path.resolve('cloned_site/anjan-prajapati-cv.pdf');
  await page.pdf({
    path: outPath,
    format: 'Letter',
    margin: { top: '0.5in', bottom: '0.5in', left: '0.5in', right: '0.5in' },
    printBackground: true
  });
  console.log('Successfully generated ATS resume PDF at:', outPath);
  await browser.close();
})();

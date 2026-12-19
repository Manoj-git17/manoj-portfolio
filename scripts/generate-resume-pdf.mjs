import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PDF = path.join(ROOT_DIR, 'public', 'Manoj_PS_Resume.pdf');

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    'No Chromium-based browser executable found. Set CHROME_PATH env var and re-run.'
  );
}

const RESUME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Manoj P.S. — Resume</title>
  <style>
    @page {
      size: A4;
      margin: 0.55in 0.6in;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      background: #ffffff;
      color: #000000;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 9.8pt;
      line-height: 1.42;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    a {
      color: #000000;
      text-decoration: underline;
      text-decoration-thickness: 0.6pt;
      text-underline-offset: 1.5pt;
    }

    .header {
      text-align: left;
      margin-bottom: 14pt;
      padding-bottom: 8pt;
      border-bottom: 1.2pt solid #000000;
    }

    .name {
      font-size: 20pt;
      font-weight: 700;
      letter-spacing: 0.4pt;
      line-height: 1.15;
      margin-bottom: 3pt;
    }

    .headline {
      font-size: 10.6pt;
      font-weight: 700;
      margin-bottom: 4pt;
    }

    .contact-line {
      font-size: 9.1pt;
      line-height: 1.45;
    }

    section {
      margin-bottom: 12pt;
    }

    section:last-child {
      margin-bottom: 0;
    }

    h2 {
      font-size: 10.2pt;
      font-weight: 700;
      letter-spacing: 0.8pt;
      text-transform: uppercase;
      border-bottom: 0.8pt solid #000000;
      padding-bottom: 2.5pt;
      margin-bottom: 6pt;
    }

    p {
      margin-bottom: 0;
    }

    .edu-title {
      font-weight: 700;
      font-size: 9.9pt;
      margin-bottom: 2pt;
    }

    .edu-meta {
      font-size: 9.3pt;
      margin-bottom: 3pt;
    }

    .edu-coursework {
      font-size: 9.3pt;
    }

    .project {
      margin-bottom: 9pt;
    }

    .project:last-child {
      margin-bottom: 0;
    }

    .project-header {
      font-size: 9.7pt;
      margin-bottom: 3pt;
      line-height: 1.38;
    }

    .project-name {
      font-weight: 700;
    }

    .project-links {
      display: block;
      font-size: 8.8pt;
      font-weight: 400;
      margin-top: 1pt;
    }

    ul {
      padding-left: 14pt;
      margin: 0;
    }

    li {
      margin-bottom: 2.5pt;
      font-size: 9.4pt;
      line-height: 1.4;
    }

    li:last-child {
      margin-bottom: 0;
    }

    .skills-list li {
      margin-bottom: 3pt;
    }

    .label {
      font-weight: 700;
    }
  </style>
</head>
<body>
  <header class="header">
    <h1 class="name">MANOJ P.S.</h1>
    <div class="headline">AI &amp; Data Science Undergraduate &mdash; AI/ML &amp; Data Science Intern</div>
    <div class="contact-line">
      Chitradurga, Karnataka (studying in Kolhapur) &middot; <a href="mailto:manojmanoj60281@gmail.com">manojmanoj60281@gmail.com</a>
    </div>
    <div class="contact-line">
      Portfolio: <a href="https://manoj-portfolio-lemon.vercel.app">manoj-portfolio-lemon.vercel.app</a> &middot; GitHub: <a href="https://github.com/Manoj-git17">github.com/Manoj-git17</a> &middot; LinkedIn: <a href="https://linkedin.com/in/manoj-aids">linkedin.com/in/manoj-aids</a>
    </div>
  </header>

  <section>
    <h2>Summary</h2>
    <p>
      B.Tech AI &amp; Data Science student entering 4th semester (Jan 2027) at NIAT, Sanjay Ghodawat University, Kolhapur, seeking an AI/ML or Data Science internship from Jan 2027 for up to 6 months (remote, or on-site in Bengaluru, Pune, or Hyderabad). Built and deployed two full-stack AI/data projects; comfortable with Python, Pandas, SQL, scikit-learn, and FastAPI, with an emphasis on tested, reproducible pipelines.
    </p>
  </section>

  <section>
    <h2>Education</h2>
    <div class="edu-title">B.Tech, Artificial Intelligence &amp; Data Science &mdash; NIAT, Sanjay Ghodawat University, Kolhapur</div>
    <div class="edu-meta">2025&ndash;2029 (expected) &middot; Entering 4th semester (Jan 2027) &middot; CGPA: 7.09 (after 2nd semester; Sem 2 SGPA 8.05)</div>
    <div class="edu-coursework"><span class="label">Relevant coursework:</span> Data Structures (A+), Database Management Systems (A), Building LLM Applications, Web Application Development II</div>
  </section>

  <section>
    <h2>Projects</h2>

    <div class="project">
      <div class="project-header">
        <span class="project-name">DataPulse &mdash; AI-Powered Business Analytics Platform</span>
        <span class="project-links">Live: <a href="https://data-pulse-phi-six.vercel.app">data-pulse-phi-six.vercel.app</a> &middot; <a href="https://github.com/Manoj-git17/DataPulse">github.com/Manoj-git17/DataPulse</a></span>
      </div>
      <ul>
        <li>Built an ETL pipeline that ingests sales CSVs, validates and quarantines invalid records, and loads a star-schema warehouse for analytics.</li>
        <li>FastAPI + PostgreSQL/SQLAlchemy backend, React 19 + TypeScript dashboard; 38/38 Pytests passing.</li>
        <li><span class="label">Stack:</span> Python, FastAPI, Pandas, PostgreSQL, SQLAlchemy, React, TypeScript, Tailwind</li>
      </ul>
    </div>

    <div class="project">
      <div class="project-header">
        <span class="project-name">TaskFlow &mdash; AI-Powered Task Management</span>
        <span class="project-links">Live: <a href="https://ai-task-manager-frontend-x3og.onrender.com">ai-task-manager-frontend-x3og.onrender.com</a> &middot; <a href="https://github.com/Manoj-git17/ai-task-manager">github.com/Manoj-git17/ai-task-manager</a></span>
      </div>
      <ul>
        <li>Web app that uses the Google Gemini API to break goals into daily tasks, with JWT authentication and persistent storage.</li>
        <li><span class="label">Stack:</span> React, Vite, Node.js, Express, SQLite, Google Gemini API, JWT</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Skills</h2>
    <ul class="skills-list">
      <li><span class="label">Languages:</span> Python, C++, SQL, JavaScript, TypeScript; C# fundamentals</li>
      <li><span class="label">AI/ML &amp; Data:</span> Scikit-Learn, Pandas, NumPy, EDA, Feature Engineering, Model Evaluation, Gemini API</li>
      <li><span class="label">Data Engineering:</span> ETL Pipelines, Star Schema Modelling, Data Ingestion, Warehousing Concepts</li>
      <li><span class="label">Backend &amp; Databases:</span> FastAPI, Node.js, Express, REST APIs, PostgreSQL, SQLite, SQLAlchemy</li>
      <li><span class="label">Tools:</span> Git, GitHub, VS Code, Linux CLI</li>
    </ul>
  </section>

  <section>
    <h2>Availability</h2>
    <p>Available from Jan 2027 for up to 6 months &middot; Remote, or on-site in Bengaluru, Pune, or Hyderabad</p>
  </section>
</body>
</html>
`;

async function generateResumePdf() {
  const executablePath = findBrowserExecutable();
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(RESUME_HTML, { waitUntil: 'load' });
    await page.pdf({
      path: OUTPUT_PDF,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
    });
    const stats = fs.statSync(OUTPUT_PDF);
    console.log(`Generated ${OUTPUT_PDF} (${stats.size} bytes) using ${executablePath}`);
  } finally {
    await browser.close();
  }
}

generateResumePdf().catch((err) => {
  console.error(err);
  process.exit(1);
});

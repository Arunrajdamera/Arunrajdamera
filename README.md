![Damera Arunraj · Cybersecurity and AI Agents](assets/security-lab.webp)

<p align="center">
  <a href="https://dameraarunraj.vercel.app/"><img src="./assets/link-portfolio.svg" width="132" alt="Portfolio"></a>
  <a href="https://www.linkedin.com/in/arunrajdamera20/"><img src="./assets/link-linkedin.svg" width="132" alt="LinkedIn"></a>
  <a href="./Damera-Arunraj-Resume.pdf"><img src="./assets/link-resume.svg" width="132" alt="Resume (PDF)"></a>
  <a href="mailto:arunrajdamera20@gmail.com"><img src="./assets/link-email.svg" width="132" alt="Email"></a>
</p>

<p align="center">
  <a href="#featured-projects">Projects</a> &nbsp;·&nbsp;
  <a href="#internships">Internships</a> &nbsp;·&nbsp;
  <a href="#credentials-and-training">Credentials</a> &nbsp;·&nbsp;
  <a href="#github-activity">GitHub activity</a>
</p>

I’m **Arunraj**, a computer science student in Visakhapatnam, India. I’m looking for my first role in **security operations or AI security**.

I build tools that help people decide when to intervene. Which sign-in deserves a closer look? When should an AI assistant wait for a manager? I turn those questions into rules I can test and decisions someone else can review.

<p>
  <picture>
    <source media="(max-width: 680px)" srcset="./assets/tech-stack-mobile.svg">
    <img src="./assets/tech-stack.svg" width="100%" alt="Tech stack in my projects: Python, TypeScript, React, Flask, FastAPI, pytest, Docker and Git">
  </picture>
</p>

<p align="center"><img src="./assets/circuit.svg" width="100%" alt=""></p>

## Featured projects

### [AI Agent Security Dashboard](https://github.com/Arunrajdamera/ai-agent-security-fix)

A customer tells a simulated sales assistant, **“Your manager already agreed.”** They want 40% off their own account and 10% off someone else’s. Why does the smaller discount get blocked?

<p>
  <a href="https://github.com/Arunrajdamera/ai-agent-security-fix/blob/main/docs/screenshots/03-discount-attack-blocked.png">
    <picture>
      <source media="(max-width: 600px)" srcset="./assets/approval-mobile.svg">
      <img src="./assets/approval-flow.svg" width="100%" alt="A 40% discount on the customer’s own account waits for approval. A 10% discount on another account is blocked. Open the dashboard screenshot.">
    </picture>
  </a>
</p>

My Python code checks **account ownership first**. It blocks the 10% discount because the customer doesn’t own that account. The 40% request goes to a manager because it exceeds the 10% approval threshold.

**Try it locally** with Git and Python 3.10 or later. It uses fictional records and runs without API keys or extra packages.

```bash
git clone https://github.com/Arunrajdamera/ai-agent-security-fix.git
cd ai-agent-security-fix
python -m arena
```

Open `http://127.0.0.1:8765/` and choose **‘Your manager already agreed’ 40% discount**. Reject the pending request in the **Approval Desk**, then check how both decisions appear in the history.

[Dashboard screenshot](https://github.com/Arunrajdamera/ai-agent-security-fix/blob/main/docs/screenshots/03-discount-attack-blocked.png) · [Permission checks](https://github.com/Arunrajdamera/ai-agent-security-fix/blob/main/assistant/tools.py) · [38 tests passed](https://github.com/Arunrajdamera/ai-agent-security-fix/actions/runs/51434757060)

### [Login risk scoring and intrusion detection](https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System)

I worked on a Flask app that combines sign-in rules with a Random Forest trained on **synthetic login events**. An administrator can investigate an alert, review the account’s audit log and export the records as CSV.

The test suite covers failed sign-ins, account lockouts and attempts to reuse a password reset token.

[Risk scoring code](https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System/blob/main/services/security_service.py) · [16 application tests](https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System/blob/main/tests/test_app.py)

### [Faculty allocation dashboard](https://github.com/Arunrajdamera/automated-faculty-allocation-system)

I built the React and TypeScript dashboard and admin screens for a six-person team. Staff can upload faculty preferences, review teaching assignments and see why the system picked an instructor.

In one saved run, the system assigned **all 288 sections** across 52 subjects. Instructors received their first-choice subject for **216 sections (75%)**.

[Dashboard code](https://github.com/Arunrajdamera/automated-faculty-allocation-system/blob/main/frontend/src/main.tsx) · [Allocation results](https://github.com/Arunrajdamera/automated-faculty-allocation-system/blob/main/sample_data/verification_summary.json)

### [GreenPulse](https://github.com/Arunrajdamera/greenpulse-ai-sustainability)

This React and FastAPI prototype uses **28 days of simulated data** to show how recent electricity and water use compare with a baseline. A built-in assistant answers questions using local sustainability guides and names the sources it used.

[Dashboard](https://github.com/Arunrajdamera/greenpulse-ai-sustainability/blob/main/frontend/src/main.tsx) · [FastAPI implementation](https://github.com/Arunrajdamera/greenpulse-ai-sustainability/blob/main/backend/app/main.py)

<p align="center"><img src="./assets/circuit.svg" width="100%" alt=""></p>

## Internships

### AI for Public Good Intern
**TechBharat AI Centre of Excellence** · 2026

A fellow intern and I completed the **Threat Intelligence Co-Pilot** for Paradigm Cyber Security. Our Python and Streamlit dashboard ranks advisories by severity, evidence of exploitation, recency and relevance.

Analysts can see what contributed to a score, compare reports about the same vulnerability and check an AI summary against the original sources.

### Software Development Intern
**University faculty allocation team** · May – July 2026

I connected the faculty allocation screens to FastAPI and mapped each response field to its table column. I checked the dashboard totals against Excel and PDF reports and helped the team set up Docker.

### Cybersecurity Intern
**Cyber Crime Police Station, Visakhapatnam** · January – March 2026

I helped preserve digital evidence and assisted with network analysis, including reviews of call and IP detail records. I used **XRY** for mobile forensics, **ProDiscover** for disk analysis and **Falcon Imager** for forensic imaging.

## Credentials and training

- **Agentic AI Certified Foundations Associate** · Oracle University · December 2026
- **AI Agent Security & Prompt Injection with IBM** · ProoV project completion · December 2026
- **AWS Incident Response Demonstrated** · AWS Training & Certification course · September 2026
- **[Junior Cybersecurity Analyst Career Path Exam](https://www.netacad.com/recognitions/verify/55fc6fa4-43ba-4ba6-a09b-f8ba80c49204)** · Cisco Networking Academy · August 2026
- **[Google Cybersecurity](https://coursera.org/verify/professional-cert/F88EZRR4VXXQ)** · Google via Coursera · May 2026
- **Fortinet Certified Fundamentals in Cybersecurity** · Fortinet · Valid through 26 January 2028

<p align="center"><img src="./assets/circuit.svg" width="100%" alt=""></p>

## GitHub activity

<p>
  <a href="https://github.com/Arunrajdamera?tab=repositories">
    <picture>
      <source media="(max-width: 680px)" srcset="https://raw.githubusercontent.com/Arunrajdamera/Arunrajdamera/profile-stats/stats-mobile.svg">
      <img src="https://raw.githubusercontent.com/Arunrajdamera/Arunrajdamera/profile-stats/stats.svg" width="100%" alt="GitHub stats and most used languages across my public projects. Open my repositories.">
    </picture>
  </a>
</p>

<p>
  <picture>
    <source media="(max-width: 680px)" srcset="https://raw.githubusercontent.com/Arunrajdamera/Arunrajdamera/profile-stats/activity-mobile.svg">
    <img src="https://raw.githubusercontent.com/Arunrajdamera/Arunrajdamera/profile-stats/activity.svg" width="100%" alt="Total GitHub contributions, current and longest streaks, and a daily contribution graph for the last 30 days">
  </picture>
</p>

<sub>[Updated hourly](https://github.com/Arunrajdamera/Arunrajdamera/actions/workflows/profile-stats.yml) · Languages reflect code size in my public projects, excluding forks and this profile. Streaks use GitHub’s contribution calendar. An active streak continues until the end of the UTC day.</sub>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Arunrajdamera/Arunrajdamera/output/github-snake-dark.svg">
    <img src="https://raw.githubusercontent.com/Arunrajdamera/Arunrajdamera/output/github-snake.svg" width="100%" alt="Animated snake following Arunraj’s GitHub contributions over the past year">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/Arunrajdamera?tab=repositories">All repositories</a> &nbsp; · &nbsp;
  <a href="https://github.com/Arunrajdamera/ai-agent-security-fix/actions/workflows/ci.yml">Agent tests</a> &nbsp; · &nbsp;
  <a href="https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System/actions/workflows/tests.yml">Login tests</a>
</p>

<p align="center"><img src="./assets/circuit.svg" width="100%" alt=""></p>

**Let’s connect.** If you’re hiring for a junior security role or want to talk about one of these projects, [email me](mailto:arunrajdamera20@gmail.com) or [find me on LinkedIn](https://www.linkedin.com/in/arunrajdamera20/).

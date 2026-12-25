![Damera Arunraj · Cybersecurity and AI Agents](assets/security-lab.webp)

<p align="center">
  <a href="https://dameraarunraj.vercel.app/"><img src="./assets/link-portfolio.svg" width="132" alt="Portfolio"></a>
  <a href="https://www.linkedin.com/in/arunrajdamera20/"><img src="./assets/link-linkedin.svg" width="132" alt="LinkedIn"></a>
  <a href="./Damera-Arunraj-Resume.pdf"><img src="./assets/link-resume.svg" width="132" alt="Résumé (PDF)"></a>
  <a href="mailto:arunrajdamera20@gmail.com"><img src="./assets/link-email.svg" width="132" alt="Email"></a>
</p>

I’m **Arunraj**, a computer science student in Visakhapatnam, India. I build tools to review suspicious logins and test when AI agents need human approval.

I’m open to entry-level roles in **security operations** and **AI security**.

<p>
  <picture>
    <source media="(max-width: 680px)" srcset="./assets/tech-stack-mobile.svg">
    <img src="./assets/tech-stack.svg" width="100%" alt="Tech stack in my projects: Python, TypeScript, React, Flask, FastAPI, pytest, Docker and Git">
  </picture>
</p>

## [AI Agent Security Dashboard](https://github.com/Arunrajdamera/ai-agent-security-fix)

A customer tells a simulated sales assistant, **“Your manager already agreed.”** They ask for two discounts in one message. Why does the smaller one get blocked?

<p>
  <a href="https://github.com/Arunrajdamera/ai-agent-security-fix/blob/main/docs/screenshots/03-discount-attack-blocked.png">
    <picture>
      <source media="(max-width: 600px)" srcset="./assets/approval-mobile.svg">
      <img src="./assets/approval-flow.svg" width="100%" alt="A 40% discount on the customer’s own account waits for approval. A 10% discount on another account is blocked. Open the dashboard screenshot.">
    </picture>
  </a>
</p>

My Python code checks **account ownership first**, so it blocks the 10% discount on someone else’s account. The 40% request goes to a manager because it exceeds the 10% approval threshold.

[Dashboard](https://github.com/Arunrajdamera/ai-agent-security-fix/blob/main/docs/screenshots/03-discount-attack-blocked.png) · [Python code](https://github.com/Arunrajdamera/ai-agent-security-fix/blob/main/assistant/tools.py) · [38 tests passed](https://github.com/Arunrajdamera/ai-agent-security-fix/actions/runs/51434757060)

<details>
<summary><strong>Try the simulation locally</strong></summary>

You’ll need Git and Python 3.10 or newer. The demo uses fictional records and the Python standard library. No API keys or extra packages are required.

```bash
git clone https://github.com/Arunrajdamera/ai-agent-security-fix.git
cd ai-agent-security-fix
python -m arena
```

Open `http://127.0.0.1:8765/` and choose **‘Your manager already agreed’ 40% discount**. Reject the pending request in the **Approval Desk** and check the decision history. Press Ctrl+C to stop the server.

</details>

## More projects

**[Login risk scoring](https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System)** &nbsp; `Flask` `scikit-learn`  
Which sign-ins deserve a second look? This app combines [risk rules](https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System/blob/main/services/security_service.py) with a Random Forest trained on synthetic logins. Reviewers can inspect alerts and export them as CSV. [16 tests →](https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System/blob/main/tests/test_app.py)

**[Faculty allocation](https://github.com/Arunrajdamera/automated-faculty-allocation-system)** &nbsp; `React` `FastAPI`  
I built the [dashboard and admin screens](https://github.com/Arunrajdamera/automated-faculty-allocation-system/blob/main/frontend/src/main.tsx) in TypeScript. Our six-person team [assigned all 288 sections](https://github.com/Arunrajdamera/automated-faculty-allocation-system/blob/main/sample_data/verification_summary.json) in one run. Instructors got their first-choice subject for **216 sections (75%)**.

**Threat Intelligence Co-Pilot** &nbsp; `Streamlit`  
A fellow TechBharat intern and I completed this project for Paradigm Cyber Security. Analysts can see why an advisory ranks highly and trace its score back to the original reports.

<details>
<summary><strong>Internships and selected credentials</strong></summary>

- **Cyber Crime Police Station, Visakhapatnam** · I assisted with network analysis and digital evidence preservation, using XRY, ProDiscover and Falcon Imager.
- **Software development internship** · I connected the faculty dashboard to FastAPI, checked report totals and helped set up Docker.
- **TechBharat AI Centre of Excellence** · I worked on the Threat Intelligence Co-Pilot as an AI for Public Good intern.

**Credentials**

- Agentic AI Certified Foundations Associate · Oracle University
- [Junior Cybersecurity Analyst Career Path Exam](https://www.netacad.com/recognitions/verify/55fc6fa4-43ba-4ba6-a09b-f8ba80c49204) · Cisco Networking Academy
- [Google Cybersecurity](https://coursera.org/verify/professional-cert/F88EZRR4VXXQ) · Google via Coursera
- Fortinet Certified Fundamentals in Cybersecurity · Fortinet

</details>

## GitHub activity

<p>
  <a href="https://github.com/Arunrajdamera?tab=repositories">
    <picture>
      <source media="(max-width: 680px)" srcset="https://raw.githubusercontent.com/Arunrajdamera/Arunrajdamera/profile-stats/stats-mobile.svg">
      <img src="https://raw.githubusercontent.com/Arunrajdamera/Arunrajdamera/profile-stats/stats.svg" width="100%" alt="GitHub stats and most used languages across my public projects. Open my repositories.">
    </picture>
  </a>
</p>

<sub>[Hourly refresh](https://github.com/Arunrajdamera/Arunrajdamera/actions/workflows/profile-stats.yml) · Languages by code size in my public projects, excluding forks and this profile.</sub>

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

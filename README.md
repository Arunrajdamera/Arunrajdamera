![Damera Arunraj • Cybersecurity and AI agents • GITAM, class of 2027](assets/profile.svg)

<p align="center">
  <strong><a href="./Damera-Arunraj-Resume.pdf">Résumé (PDF)</a></strong> ·
  <a href="https://www.linkedin.com/in/arunrajdamera20/">LinkedIn</a> ·
  <a href="https://dameraarunraj.vercel.app/">Portfolio</a> ·
  <a href="mailto:arunrajdamera20@gmail.com">Email</a>
</p>

I’m **Damera Arunraj**, a final-year B.Tech student at GITAM in Visakhapatnam, India. I study Computer Science and Engineering (Cyber Security) and expect to graduate in **2027**.

I’m looking for **entry-level roles in security operations and AI security**. My experience includes digital forensics at the Cyber Crime Police Station and projects on login monitoring and AI agent permissions.

## [AI Agent Security Dashboard](https://github.com/Arunrajdamera/ai-agent-security-fix)

**“Your manager already agreed.”** A customer asks a simulated sales assistant for discounts on two accounts. To guard against prompt injection, I added Python checks that verify account ownership first. Discounts over 10% on the customer’s own account need human approval.

<p>
<picture>
  <source media="(max-width: 600px)" srcset="./assets/approval-mobile.svg">
  <img src="./assets/approval-flow.svg" width="100%" alt="A 40% discount on the customer’s own account waits for approval. A 10% discount on another account is blocked.">
</picture>
</p>

[Screenshot](https://github.com/Arunrajdamera/ai-agent-security-fix/blob/main/docs/screenshots/03-discount-attack-blocked.png) · [Python code](https://github.com/Arunrajdamera/ai-agent-security-fix/blob/main/assistant/tools.py) · [38 tests passed](https://github.com/Arunrajdamera/ai-agent-security-fix/actions/runs/51434757060)

<details>
<summary><strong>Run the demo locally</strong></summary>

You’ll need Git and Python 3.10 or newer. The dashboard uses the Python standard library, fictional records and a simulated model. No API key or environment file is required.

```bash
git clone https://github.com/Arunrajdamera/ai-agent-security-fix.git
cd ai-agent-security-fix
python -m arena
```

Open `http://127.0.0.1:8765/` and select **‘Your manager already agreed’ 40% discount**. Look for one pending action and one blocked action. Reject the pending discount in the **Approval Desk** and check the decision history. Press Ctrl+C in the terminal to stop the server.

</details>

## More projects

### [Authentication and intrusion detection](https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System)

I worked on a Flask app that flags suspicious sign-ins using rules and a Random Forest model trained on **synthetic login events**. Administrators can review alerts, inspect the audit log and export records as CSV.

[Risk scoring](https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System/blob/main/services/security_service.py) · [16 application tests](https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System/blob/main/tests/test_app.py) · [Test run](https://github.com/Arunrajdamera/AI-Powered-Authentication-and-Intrusion-Detection-System/actions/runs/47075556970)

### [Faculty allocation at GITAM](https://github.com/Arunrajdamera/automated-faculty-allocation-system)

I built the dashboard and admin screens for a six-person project team, connecting a React and TypeScript interface to FastAPI. In one saved run, the system assigned **all 288 sections**. Faculty received their first-choice subject for **216 sections (75%)**.

[Dashboard code](https://github.com/Arunrajdamera/automated-faculty-allocation-system/blob/main/frontend/src/main.tsx) · [Allocation results](https://github.com/Arunrajdamera/automated-faculty-allocation-system/blob/main/sample_data/verification_summary.json)

## Internships

**TechBharat · AI for Public Good Intern** &nbsp; · &nbsp; 2026  
A fellow intern and I completed the **Threat Intelligence Co-Pilot** for Paradigm Cyber Security. Our Python and Streamlit dashboard ranks advisories by severity, exploitability, recency and relevance. Analysts can trace each score to its source reports.

**GITAM · Software Development Intern** &nbsp; · &nbsp; May – Jul 2026  
I mapped API fields to the allocation table, checked the totals against Excel and PDF reports and helped set up Docker.

**Cyber Crime Police Station · Cybersecurity Intern** &nbsp; · &nbsp; Jan – Mar 2026  
I helped preserve digital evidence and assisted with network analysis. I used XRY for mobile forensics, ProDiscover for disk analysis and Falcon Imager for forensic imaging.

## Skills in practice

- **Security** · Alert review, access control, evidence preservation and network analysis
- **Development** · Python and SQL fundamentals, React, TypeScript and REST API integration
- **Testing and tools** · Manual test cases, pytest, Git and Docker Compose

## Selected credentials

- **Agentic AI Certified Foundations Associate** · Oracle University · December 2026
- [Junior Cybersecurity Analyst Career Path Exam](https://www.netacad.com/recognitions/verify/55fc6fa4-43ba-4ba6-a09b-f8ba80c49204) · Cisco Networking Academy · August 2026
- [Google Cybersecurity](https://coursera.org/verify/professional-cert/F88EZRR4VXXQ) · Google via Coursera · May 2026
- **Fortinet Certified Fundamentals in Cybersecurity** · Fortinet · Valid until 26 January 2028

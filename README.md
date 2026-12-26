# SkillPath AI

**Learn Skills. Build Your Future.**

SkillPath AI is a clean, pure-code student learning and career guidance website with **zero binary files** and **zero external package installation required** to run in VS Code.

## Quick Start in VS Code (1 Command)

1. Open the `SkillPath-AI` folder in **VS Code**.
2. Open the integrated terminal (`` Ctrl + ` ``).
3. Run:

```powershell
python -B server/server.py
```

4. Open **http://localhost:5000** in your browser.

- Click **Use Demo Student Account (Arjun Mehta)** on the Sign In page (or register a new student account).
- Demo credentials: `arjun@skillpath.edu` / `Student@123`.

## Features Included

- **Home, Registration, Login & Profile**
- **Student Dashboard** with learning progress & weak-topic alerts
- **6 Programming Tracks** (C, C++, Python, Java, DSA, SQL & DBMS) with explanations, code examples, expected outputs, practice questions, and completion tracking
- **Assessments** (MCQ, output prediction, debugging, Python coding challenges) with marks, percentage, explanations, and weak-topic analysis
- **Aptitude & Logical Reasoning** practice
- **AI Career Guidance, Skill Gap Analysis & 12-Week Personalized Roadmap**
- **AI Mentor Chatbot** (works out of the box in demo mode; optionally set `GEMINI_API_KEY` for live LLM replies)
- **Project Recommendations, Internships & Free Certifications, Interview Prep, ATS Resume Builder (PDF Print), & Weekly Progress Report**

## MySQL Setup (Optional)

SQL schema and seed files are included in `database/schema.sql` and `database/seed.sql`.

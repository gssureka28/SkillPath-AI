"""Personalized Learning Roadmap Generator for SkillPath AI."""

ROLE_TRACKS = {
    "Full-Stack Developer": [
        {
            "phase": "Phase 1: Core Programming & Web Foundations",
            "weeks": "Weeks 1–3",
            "focus": "Master problem solving, C/Python basics, HTML5, CSS3, and modern JavaScript.",
            "milestones": [
                {"id": "fs-1", "title": "Complete Python/C Fundamentals & Functions", "link": "/learn/python-programming", "completed": False},
                {"id": "fs-2", "title": "Build Responsive Portfolio Layout with Semantic CSS", "link": "/projects", "completed": False},
                {"id": "fs-3", "title": "Pass Core Programming Diagnostic Assessment", "link": "/assessments", "completed": False},
            ],
        },
        {
            "phase": "Phase 2: Frontend & Database Engineering",
            "weeks": "Weeks 4–6",
            "focus": "Build interactive UIs in React and master relational schema design in MySQL.",
            "milestones": [
                {"id": "fs-4", "title": "Complete SQL & DBMS: JOINs, Indexing & Normalization", "link": "/learn/sql-dbms", "completed": False},
                {"id": "fs-5", "title": "Build Component-Driven React Dashboard", "link": "/projects", "completed": False},
                {"id": "fs-6", "title": "Score 80%+ on SQL & DBMS Mastery Quiz", "link": "/assessments", "completed": False},
            ],
        },
        {
            "phase": "Phase 3: Backend APIs & DSA for Interviews",
            "weeks": "Weeks 7–9",
            "focus": "Create REST APIs with Node.js/Express and practice Arrays, Trees & Hashing.",
            "milestones": [
                {"id": "fs-7", "title": "Complete DSA Arrays, Two Pointers & Trees", "link": "/learn/dsa", "completed": False},
                {"id": "fs-8", "title": "Build Authenticated Full-Stack Capstone App", "link": "/projects", "completed": False},
                {"id": "fs-9", "title": "Practice 30 Aptitude & Logical Reasoning Problems", "link": "/aptitude", "completed": False},
            ],
        },
        {
            "phase": "Phase 4: Placement Readiness & Portfolio",
            "weeks": "Weeks 10–12",
            "focus": "Polish ATS resume, mock interviews, and apply for internships.",
            "milestones": [
                {"id": "fs-10", "title": "Generate ATS-Ready Technical Resume", "link": "/resume", "completed": False},
                {"id": "fs-11", "title": "Complete Core CS & HR Interview Prep", "link": "/interview-prep", "completed": False},
                {"id": "fs-12", "title": "Apply to 5 Curated Tech Internships", "link": "/resources", "completed": False},
            ],
        },
    ],
    "Software Development Engineer (SDE)": [
        {
            "phase": "Phase 1: Language Mastery (C++ / Java)",
            "weeks": "Weeks 1–3",
            "focus": "Master pointers, OOP, STL/Collections, and time/space complexity.",
            "milestones": [
                {"id": "sde-1", "title": "Complete C++ STL or Java Collections Track", "link": "/learn/cpp-programming", "completed": False},
                {"id": "sde-2", "title": "Solve 15 Output & Debugging Challenges", "link": "/assessments", "completed": False},
            ],
        },
        {
            "phase": "Phase 2: Core Data Structures & Algorithms",
            "weeks": "Weeks 4–7",
            "focus": "Deep dive into Arrays, Linked Lists, Stacks, Queues, Trees, and Dynamic Programming.",
            "milestones": [
                {"id": "sde-3", "title": "Complete All DSA Track Modules", "link": "/learn/dsa", "completed": False},
                {"id": "sde-4", "title": "Score 75%+ on DSA Coding Assessments", "link": "/assessments", "completed": False},
            ],
        },
        {
            "phase": "Phase 3: Databases & System Foundations",
            "weeks": "Weeks 8–10",
            "focus": "SQL optimization, ACID transactions, OS, and Computer Networks.",
            "milestones": [
                {"id": "sde-5", "title": "Complete SQL & DBMS Normalization & Indexing", "link": "/learn/sql-dbms", "completed": False},
                {"id": "sde-6", "title": "Master Core CS Interview Flashcards", "link": "/interview-prep", "completed": False},
            ],
        },
        {
            "phase": "Phase 4: Mock Interviews & Applications",
            "weeks": "Weeks 11–12",
            "focus": "Aptitude speed drills, resume optimization, and internship applications.",
            "milestones": [
                {"id": "sde-7", "title": "Build SDE Resume with Project Metrics", "link": "/resume", "completed": False},
                {"id": "sde-8", "title": "Complete Timed Aptitude Practice", "link": "/aptitude", "completed": False},
            ],
        },
    ],
    "Data Scientist / AI Engineer": [
        {
            "phase": "Phase 1: Python & Mathematical Foundations",
            "weeks": "Weeks 1–3",
            "focus": "Pythonic programming, data structures, probability, and linear algebra.",
            "milestones": [
                {"id": "ds-1", "title": "Complete Python Programming Track", "link": "/learn/python-programming", "completed": False},
                {"id": "ds-2", "title": "Pass Python Fundamentals Assessment", "link": "/assessments", "completed": False},
            ],
        },
        {
            "phase": "Phase 2: SQL & Data Wrangling",
            "weeks": "Weeks 4–6",
            "focus": "Extract, clean, and aggregate large datasets using SQL and Python.",
            "milestones": [
                {"id": "ds-3", "title": "Master SQL Joins & Aggregations", "link": "/learn/sql-dbms", "completed": False},
                {"id": "ds-4", "title": "Build Data Analysis Project", "link": "/projects", "completed": False},
            ],
        },
        {
            "phase": "Phase 3: Machine Learning & Algorithms",
            "weeks": "Weeks 7–10",
            "focus": "Supervised/unsupervised learning, feature engineering, and model evaluation.",
            "milestones": [
                {"id": "ds-5", "title": "Complete DSA Complexity & Graph Algorithms", "link": "/learn/dsa", "completed": False},
                {"id": "ds-6", "title": "Earn Free ML/Data Science Certification", "link": "/resources", "completed": False},
            ],
        },
        {
            "phase": "Phase 4: Portfolio & Technical Interviews",
            "weeks": "Weeks 11–12",
            "focus": "Quantify model accuracy on your resume and practice case studies.",
            "milestones": [
                {"id": "ds-7", "title": "Create Data Science Resume", "link": "/resume", "completed": False},
                {"id": "ds-8", "title": "Review ML & SQL Interview Questions", "link": "/interview-prep", "completed": False},
            ],
        },
    ],
}


def generate_roadmap(target_role="Full-Stack Developer", skill_level="Beginner", weak_topics=None):
    """Return a structured, personalized multi-phase learning roadmap."""
    phases = ROLE_TRACKS.get(target_role, ROLE_TRACKS["Full-Stack Developer"])
    cloned = []
    for p in phases:
        cloned.append({
            "phase": p["phase"],
            "weeks": p["weeks"],
            "focus": p["focus"],
            "milestones": [dict(m) for m in p["milestones"]],
        })

    if weak_topics:
        cloned[0]["milestones"].insert(
            0,
            {
                "id": "weak-remediation",
                "title": f"Priority Revision: {', '.join(weak_topics[:2])}",
                "link": "/learn",
                "completed": False,
            },
        )

    return {
        "target_role": target_role,
        "skill_level": skill_level,
        "estimated_duration": "12 Weeks" if skill_level == "Beginner" else "8–10 Weeks",
        "phases": cloned,
    }

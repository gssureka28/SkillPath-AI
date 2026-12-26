"""Career Recommendation Engine for SkillPath AI."""

CAREER_PROFILES = [
    {
        "id": "fullstack-developer",
        "title": "Full-Stack Developer",
        "salary_range": "₹6 LPA – ₹18 LPA ($70k – $135k)",
        "demand": "Very High",
        "required_skills": ["HTML/CSS", "JavaScript", "React", "Node.js", "SQL", "REST APIs", "Git", "Data Structures"],
        "summary": "Build end-to-end web applications covering responsive user interfaces, backend APIs, and relational databases.",
        "top_companies": ["Atlassian", "Razorpay", "Swiggy", "Microsoft", "Zoho"],
        "starter_project": "Student Placement & Learning Tracker with React, Node.js, and MySQL"
    },
    {
        "id": "sde-backend",
        "title": "Software Development Engineer (SDE)",
        "salary_range": "₹8 LPA – ₹24 LPA ($95k – $160k)",
        "demand": "Very High",
        "required_skills": ["Data Structures", "Algorithms", "C++", "Java", "Python", "SQL", "System Design", "OOP"],
        "summary": "Design scalable algorithms, distributed services, and high-throughput backend systems.",
        "top_companies": ["Amazon", "Google", "Flipkart", "Uber", "Adobe"],
        "starter_project": "High-Speed URL Shortener & Rate Limiter with Caching"
    },
    {
        "id": "data-scientist-ai",
        "title": "Data Scientist / AI Engineer",
        "salary_range": "₹7 LPA – ₹22 LPA ($85k – $155k)",
        "demand": "High",
        "required_skills": ["Python", "SQL", "Statistics", "Machine Learning", "Pandas", "Data Visualization", "Algorithms"],
        "summary": "Analyze complex datasets, train predictive models, and deploy intelligent data-driven products.",
        "top_companies": ["Fractal", "Mu Sigma", "NVIDIA", "Walmart Global Tech", "IBM"],
        "starter_project": "Student Dropout & Career Readiness Predictor in Python"
    },
    {
        "id": "data-engineer",
        "title": "Database & Data Engineer",
        "salary_range": "₹6.5 LPA – ₹19 LPA ($80k – $140k)",
        "demand": "High",
        "required_skills": ["SQL", "DBMS", "Python", "Data Modeling", "ETL Pipelines", "Indexing", "Linux"],
        "summary": "Architect reliable data pipelines, optimize relational databases, and manage analytical warehouses.",
        "top_companies": ["Snowflake", "Databricks", "Oracle", "PhonePe", "Paytm"],
        "starter_project": "Automated E-Commerce Sales ETL Pipeline with MySQL & Python"
    },
    {
        "id": "cloud-devops",
        "title": "Cloud & DevOps Engineer",
        "salary_range": "₹7 LPA – ₹20 LPA ($85k – $145k)",
        "demand": "High",
        "required_skills": ["Linux", "Git", "Docker", "CI/CD", "Python", "Networking", "SQL"],
        "summary": "Automate deployments, monitor cloud infrastructure, and ensure high availability for production apps.",
        "top_companies": ["AWS", "Cloudflare", "Freshworks", "Cisco", "Red Hat"],
        "starter_project": "Containerized Microservice Deployment with Health Monitoring"
    },
    {
        "id": "cybersecurity-analyst",
        "title": "Cybersecurity Analyst",
        "salary_range": "₹6 LPA – ₹17 LPA ($75k – $130k)",
        "demand": "Growing",
        "required_skills": ["Networking", "Linux", "C", "Python", "SQL", "Web Security", "Cryptography"],
        "summary": "Protect applications and networks by identifying vulnerabilities, securing APIs, and analyzing threats.",
        "top_companies": ["Palo Alto Networks", "CrowdStrike", "TCS Cyber", "Deloitte", "Zscaler"],
        "starter_project": "Network Port Scanner & Password Strength Auditor in Python"
    }
]


def recommend_careers(skills=None, interests=None, assessment_avg=0):
    """Rank career paths based on overlap with student skills and interests."""
    skills_lower = {s.strip().lower() for s in (skills or []) if s.strip()}
    interests_lower = {i.strip().lower() for i in (interests or []) if i.strip()}

    results = []
    for profile in CAREER_PROFILES:
        req = profile["required_skills"]
        matched = [r for r in req if r.lower() in skills_lower or any(r.lower() in sk or sk in r.lower() for sk in skills_lower)]
        missing = [r for r in req if r not in matched]

        base_score = (len(matched) / max(len(req), 1)) * 75
        interest_bonus = 15 if any(
            kw in profile["title"].lower() or kw in profile["summary"].lower()
            for kw in interests_lower
        ) else 5
        perf_bonus = min(10, (float(assessment_avg or 0) / 100.0) * 10)
        match_score = round(min(98, base_score + interest_bonus + perf_bonus))

        results.append({
            **profile,
            "match_score": match_score,
            "matched_skills": matched,
            "missing_skills": missing,
        })

    results.sort(key=lambda x: x["match_score"], reverse=True)
    return results

"""SkillPath AI - Python AI & Analytics Engine."""

import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import requests

from career_recommendation import recommend_careers
from skill_analysis import analyze_skill_gap
from roadmap_generator import generate_roadmap

load_dotenv()

app = Flask(__name__)
CORS(app)


def mentor_fallback_reply(question, student_context=None):
    """Context-aware mentor response when no external LLM API key is configured."""
    q = (question or "").lower()
    ctx = student_context or {}
    name = ctx.get("full_name", "there").split(" ")[0]
    role = ctx.get("target_role", "Software Developer")
    weak = ctx.get("weak_topics", [])

    if "pointer" in q or " c " in f" {q} " or "memory" in q:
        return (
            f"Great question, {name}! In C, a pointer stores the memory address of another variable (`int *ptr = &x;`).\n\n"
            "**3 rules to remember:**\n"
            "1. `&` gets the address of a variable; `*` dereferences (reads/writes the value at that address).\n"
            "2. Always initialize pointers (`int *p = NULL;`) before dereferencing to avoid undefined behavior.\n"
            "3. When allocating heap memory with `malloc`, always `free(p)` after use.\n\n"
            "Try the **Pointers & Memory** lesson in C Programming and test yourself with the output prediction quiz!"
        )

    if "dsa" in q or "array" in q or "tree" in q or "sliding window" in q or "algorithm" in q:
        return (
            f"To master DSA for {role} interviews, follow a pattern-based approach rather than memorizing problems:\n\n"
            "1. **Arrays & Strings**: Two Pointers & Sliding Window (covers ~30% of entry-level coding rounds).\n"
            "2. **Hashing**: Use hash maps/sets to turn O(n²) lookups into O(n).\n"
            "3. **Stacks & Queues**: Monotonic stacks, balanced parentheses, BFS.\n"
            "4. **Trees & Graphs**: Master DFS (recursion) and BFS (queue) traversals.\n\n"
            "Head over to **Learn → Data Structures & Algorithms** and attempt the topic assessment to track your accuracy."
        )

    if "sql" in q or "join" in q or "dbms" in q or "normal" in q:
        return (
            "SQL & DBMS are among the highest-ROI topics for technical interviews:\n\n"
            "- **INNER JOIN** returns only matching rows from both tables.\n"
            "- **LEFT JOIN** keeps all rows from the left table and fills unmatched right columns with `NULL`.\n"
            "- **Normalization (1NF → 2NF → 3NF)** removes redundant data and update anomalies.\n"
            "- **Indexes** speed up `WHERE` and `JOIN` lookups using B-Tree structures.\n\n"
            "You can practice live query patterns in **Learn → SQL & DBMS**."
        )

    if "python" in q or "decorator" in q or "list" in q:
        return (
            "Python shines because of its clean syntax and rich standard library:\n\n"
            "- Prefer **list comprehensions** (`[x*x for x in nums if x % 2 == 0]`) for readable transformations.\n"
            "- Use **dictionaries** and `collections.Counter` for O(1) average frequency counting.\n"
            "- Use **generators** (`yield`) when processing large streams without loading everything into memory."
        )

    if "java" in q or "oop" in q or "c++" in q or "stl" in q:
        return (
            "For OOP and strongly-typed languages (Java & C++):\n\n"
            "- **Encapsulation**: Keep fields `private` and expose validated methods.\n"
            "- **Polymorphism**: Program to interfaces (`List<String> list = new ArrayList<>()`).\n"
            "- **C++ STL**: Master `vector`, `unordered_map`, `set`, and `priority_queue`—they solve 90% of coding test problems cleanly."
        )

    if "resume" in q or "interview" in q or "internship" in q or "career" in q:
        return (
            f"Here is a focused placement checklist for your **{role}** goal:\n\n"
            "1. **Projects**: Showcase 2–3 deployed or GitHub-documented projects with measurable impact.\n"
            "2. **Resume**: Keep it 1 page, ATS-friendly, with action verbs (Built, Optimized, Designed). Use our **Resume Builder** to export a clean PDF.\n"
            "3. **Aptitude & Core CS**: Practice 15 mins of Quantitative/Logical Aptitude daily alongside OS, DBMS, and OOP flashcards.\n"
            "4. **Certifications**: Check **Internships & Certifications** for free verified credentials."
        )

    if "weak" in q or "improve" in q or "progress" in q:
        weak_str = ", ".join(weak) if weak else "Sliding Window and Pointers"
        return (
            f"Based on your SkillPath AI activity, {name}, your top focus areas right now are: **{weak_str}**.\n\n"
            "Recommended 3-step loop:\n"
            "1. Re-read the topic explanation and trace the expected output line by line.\n"
            "2. Solve the 2 practice questions without peeking at the hint.\n"
            "3. Retake the topic assessment to push your score above 80%."
        )

    return (
        f"Hi {name}! I'm your **SkillPath AI Mentor**. Since you're aiming for **{role}**, I can help you with:\n\n"
        "- **Programming concepts** (C, C++, Python, Java, DSA, SQL & DBMS)\n"
        "- **Debugging & code logic** (paste a snippet or ask about output behavior)\n"
        "- **Career & Roadmap advice** (skill gaps, projects, internships, and interview prep)\n\n"
        "Try asking: *\"Explain pointers in C\"*, *\"How should I prepare for DSA?\"*, or *\"Review my weak topics\"*."
    )


def call_external_llm_if_configured(question, student_context):
    """Optionally use GEMINI_API_KEY if present in environment."""
    gemini_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not gemini_key:
        return None

    try:
        ctx = student_context or {}
        system_hint = (
            f"You are SkillPath AI Mentor, a concise, encouraging computer science and career mentor. "
            f"Student target role: {ctx.get('target_role', 'Software Developer')}. "
            f"Weak topics: {', '.join(ctx.get('weak_topics', [])) or 'None recorded'}. "
            f"Answer clearly in under 180 words with practical examples."
        )
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={gemini_key}"
        payload = {
            "contents": [
                {"parts": [{"text": f"{system_hint}\n\nStudent Question: {question}"}]}
            ]
        }
        resp = requests.post(url, json=payload, timeout=10)
        if resp.status_code == 200:
            data = resp.json()
            candidates = data.get("candidates", [])
            if candidates:
                parts = candidates[0].get("content", {}).get("parts", [])
                if parts and parts[0].get("text"):
                    return parts[0]["text"]
    except Exception:
        pass
    return None


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "skillpath-ai-engine"})


@app.route("/api/ai/career-recommendations", methods=["POST"])
def career_recommendations_route():
    data = request.get_json(silent=True) or {}
    recommendations = recommend_careers(
        skills=data.get("skills", []),
        interests=data.get("interests", []),
        assessment_avg=data.get("assessment_avg", 0),
    )
    return jsonify({"recommendations": recommendations})


@app.route("/api/ai/skill-gap", methods=["POST"])
def skill_gap_route():
    data = request.get_json(silent=True) or {}
    analysis = analyze_skill_gap(
        target_role=data.get("target_role", "Full-Stack Developer"),
        current_skills=data.get("current_skills", []),
        weak_topics=data.get("weak_topics", []),
    )
    return jsonify(analysis)


@app.route("/api/ai/roadmap", methods=["POST"])
def roadmap_route():
    data = request.get_json(silent=True) or {}
    roadmap = generate_roadmap(
        target_role=data.get("target_role", "Full-Stack Developer"),
        skill_level=data.get("skill_level", "Beginner"),
        weak_topics=data.get("weak_topics", []),
    )
    return jsonify(roadmap)


@app.route("/api/ai/mentor", methods=["POST"])
def mentor_route():
    data = request.get_json(silent=True) or {}
    question = data.get("question", "").strip()
    student_context = data.get("student_context", {})
    if not question:
        return jsonify({"error": "Question is required"}), 400

    reply = call_external_llm_if_configured(question, student_context)
    mode = "llm" if reply else "demo"
    if not reply:
        reply = mentor_fallback_reply(question, student_context)

    return jsonify({"reply": reply, "mode": mode})


if __name__ == "__main__":
    port = int(os.getenv("AI_ENGINE_PORT", "5001"))
    app.run(host="0.0.0.0", port=port, debug=False)

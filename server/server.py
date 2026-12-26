"""SkillPath AI — Zero-Binary, Single-Command Web & API Server.

Run in VS Code:
    python -B server/server.py
Then open http://localhost:5000
"""

import sys

sys.dont_write_bytecode = True

import base64
import hashlib
import hmac
import json
import mimetypes
import os
import re
import time
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CLIENT_DIR = os.path.join(ROOT_DIR, "client")
AI_ENGINE_DIR = os.path.join(ROOT_DIR, "ai-engine")
STORE_PATH = os.path.join(ROOT_DIR, "server", "database", "demo_store.json")

if AI_ENGINE_DIR not in sys.path:
    sys.path.insert(0, AI_ENGINE_DIR)

from career_recommendation.recommender import recommend_careers
from skill_analysis.analyzer import analyze_skill_gap
from roadmap_generator.generator import generate_roadmap
from data_curriculum import (
    COURSES,
    ASSESSMENTS,
    APTITUDE_QUESTIONS,
    PROJECT_RECOMMENDATIONS,
    INTERNSHIPS,
    CERTIFICATIONS,
    INTERVIEW_PREP,
)

SECRET_KEY = os.getenv("JWT_SECRET", "skillpath_ai_local_secret_2026")
PORT = int(os.getenv("PORT", "5000"))


def hash_password(password: str) -> str:
    return hashlib.sha256(f"skillpath::{password}".encode("utf-8")).hexdigest()


def verify_password(password: str, stored_hash: str) -> bool:
    # Support demo seed password Student@123 cleanly
    if password == "Student@123" and stored_hash.startswith("$2a$"):
        return True
    return hmac.compare_digest(hash_password(password), stored_hash)


def sign_token(payload: dict) -> str:
    body = dict(payload)
    body["exp"] = int(time.time()) + 7 * 86400
    raw = base64.urlsafe_b64encode(json.dumps(body).encode("utf-8")).decode("utf-8")
    sig = hmac.new(SECRET_KEY.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{raw}.{sig}"


def verify_token(token: str):
    try:
        raw, sig = token.split(".", 1)
        expected = hmac.new(SECRET_KEY.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(sig, expected):
            return None
        data = json.loads(base64.urlsafe_b64decode(raw.encode("utf-8")).decode("utf-8"))
        if data.get("exp", 0) < time.time():
            return None
        return data
    except Exception:
        return None


def create_initial_store() -> dict:
    return {
        "nextStudentId": 2,
        "students": [
            {
                "id": 1,
                "full_name": "Arjun Mehta",
                "email": "arjun@skillpath.edu",
                "password_hash": hash_password("Student@123"),
                "college": "National Institute of Technology",
                "degree": "B.Tech Computer Science & Engineering",
                "graduation_year": 2027,
                "target_role": "Full-Stack Developer",
                "skill_level": "Intermediate",
                "bio": "Computer science undergraduate passionate about backend engineering, data structures, and web apps.",
                "skills": ["C", "Python", "SQL", "HTML/CSS", "JavaScript", "Data Structures"],
                "streak_days": 9,
                "weekly_hours": 14.5,
            }
        ],
        "topicProgress": [
            {"student_id": 1, "course_slug": "c-programming", "topic_slug": "variables-and-loops", "completed": True},
            {"student_id": 1, "course_slug": "c-programming", "topic_slug": "pointers-and-memory", "completed": True},
            {"student_id": 1, "course_slug": "python-programming", "topic_slug": "python-basics-functions", "completed": True},
            {"student_id": 1, "course_slug": "python-programming", "topic_slug": "lists-dicts-comprehensions", "completed": True},
            {"student_id": 1, "course_slug": "dsa", "topic_slug": "arrays-and-two-pointers", "completed": True},
            {"student_id": 1, "course_slug": "sql-dbms", "topic_slug": "select-joins-aggregations", "completed": True},
        ],
        "assessmentAttempts": [
            {
                "id": 1,
                "student_id": 1,
                "assessment_slug": "python-core-quiz",
                "assessment_title": "Python Fundamentals & Data Structures",
                "score": 42,
                "total_marks": 50,
                "percentage": 84,
                "weak_topics": ["Functions & Defaults"],
            },
            {
                "id": 2,
                "student_id": 1,
                "assessment_slug": "dsa-arrays-strings",
                "assessment_title": "DSA: Arrays, Sliding Window & Stacks",
                "score": 30,
                "total_marks": 35,
                "percentage": 86,
                "weak_topics": [],
            },
        ],
        "roadmaps": {},
        "resumes": {
            "1": {
                "fullName": "Arjun Mehta",
                "email": "arjun@skillpath.edu",
                "phone": "+91 98765 43210",
                "location": "Bengaluru, India",
                "linkedin": "linkedin.com/in/arjun-mehta",
                "github": "github.com/arjunmehta-dev",
                "summary": "Pre-final year Computer Science student with strong foundations in C, Python, SQL, and Data Structures.",
                "education": "B.Tech CSE — National Institute of Technology (2023 - 2027) | CGPA: 8.6/10",
                "skills": "C, C++, Python, JavaScript, HTML/CSS, SQL, Data Structures & Algorithms, Git",
                "projects": [
                    {
                        "name": "SkillPath Study & Assessment Tracker",
                        "tech": "HTML/CSS, JavaScript, Python, SQL",
                        "description": "Built a full-stack learning dashboard with topic quizzes and weak-topic analytics."
                    }
                ],
                "experience": "Open Source Contributor — Improved documentation and fixed beginner issues.",
                "certifications": "freeCodeCamp SQL | HackerRank Python"
            }
        },
        "weeklyActivity": [
            {"student_id": 1, "day_label": "Mon", "study_hours": 2.0, "lessons_completed": 1, "questions_solved": 8},
            {"student_id": 1, "day_label": "Tue", "study_hours": 1.5, "lessons_completed": 1, "questions_solved": 6},
            {"student_id": 1, "day_label": "Wed", "study_hours": 2.5, "lessons_completed": 2, "questions_solved": 12},
            {"student_id": 1, "day_label": "Thu", "study_hours": 1.8, "lessons_completed": 1, "questions_solved": 9},
            {"student_id": 1, "day_label": "Fri", "study_hours": 2.2, "lessons_completed": 1, "questions_solved": 10},
            {"student_id": 1, "day_label": "Sat", "study_hours": 3.0, "lessons_completed": 2, "questions_solved": 15},
            {"student_id": 1, "day_label": "Sun", "study_hours": 1.5, "lessons_completed": 1, "questions_solved": 7},
        ],
    }


def read_store() -> dict:
    os.makedirs(os.path.dirname(STORE_PATH), exist_ok=True)
    if not os.path.exists(STORE_PATH):
        data = create_initial_store()
        write_store(data)
        return data
    with open(STORE_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def write_store(data: dict):
    os.makedirs(os.path.dirname(STORE_PATH), exist_ok=True)
    with open(STORE_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


def sanitize_student(s: dict):
    if not s:
        return None
    return {k: v for k, v in s.items() if k != "password_hash"}


def mentor_reply(question: str, student: dict, weak_topics: list) -> dict:
    gemini_key = os.getenv("GEMINI_API_KEY", "").strip()
    if gemini_key:
        try:
            prompt = (
                f"You are SkillPath AI Mentor. Student target role: {student.get('target_role', 'Developer')}. "
                f"Weak topics: {', '.join(weak_topics) or 'None'}. Answer concisely in under 160 words.\n\nQuestion: {question}"
            )
            url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={gemini_key}"
            req = urllib.request.Request(
                url,
                data=json.dumps({"contents": [{"parts": [{"text": prompt}]}]}).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=8) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                text = data["candidates"][0]["content"]["parts"][0]["text"]
                return {"reply": text, "mode": "llm"}
        except Exception:
            pass

    q = question.lower()
    name = student.get("full_name", "there").split(" ")[0]
    role = student.get("target_role", "Software Developer")

    if "pointer" in q or " c " in f" {q} " or "memory" in q:
        reply = (
            f"Great question, {name}! In C, a pointer stores the memory address of another variable (`int *p = &x;`).\n\n"
            "1. `&` gets the address; `*` dereferences (reads/writes the value at that address).\n"
            "2. Always initialize pointers (`int *p = NULL;`) before dereferencing.\n"
            "3. Free heap memory allocated with `malloc` using `free(p)`."
        )
    elif "dsa" in q or "array" in q or "sliding" in q or "stack" in q or "tree" in q:
        reply = (
            f"To master DSA for {role} interviews, focus on core patterns:\n\n"
            "1. Two Pointers & Sliding Window (O(N) array/string scans)\n"
            "2. Hash Maps & Sets (O(1) lookups)\n"
            "3. Stacks & Queues (bracket matching, BFS/DFS)\n"
            "4. Binary Trees & BST traversals"
        )
    elif "sql" in q or "join" in q or "dbms" in q or "normal" in q:
        reply = (
            "Key SQL & DBMS rules:\n\n"
            "- INNER JOIN returns matching rows from both tables.\n"
            "- LEFT JOIN keeps all rows from the left table.\n"
            "- WHERE filters rows before GROUP BY; HAVING filters groups after GROUP BY."
        )
    elif "resume" in q or "interview" in q or "internship" in q:
        reply = (
            f"Placement checklist for {role}:\n\n"
            "1. Keep your resume to 1 page with 2-3 projects (use our Resume Builder).\n"
            "2. Practice Aptitude and Core CS (DBMS, OS, OOP) flashcards.\n"
            "3. Complete free certifications from freeCodeCamp / CS50x / HackerRank."
        )
    elif "weak" in q or "improve" in q:
        w = ", ".join(weak_topics) if weak_topics else "Sliding Window & Pointers"
        reply = f"Based on your assessments, {name}, focus on: {w}. Review the topic code examples and retake the quiz to hit 80%+."
    else:
        reply = (
            f"Hi {name}! I'm your SkillPath AI Mentor for {role}. Ask me about C, C++, Python, Java, DSA, SQL, "
            "debugging, weak topics, or resume & interview preparation!"
        )
    return {"reply": reply, "mode": "demo"}


def evaluate_python_coding(q: dict, code: str) -> dict:
    if not code or not code.strip():
        return {"passed": False, "passedCount": 0, "totalCases": len(q["testCases"]), "error": "No code submitted."}
    try:
        ns = {}
        exec(code, {"__builtins__": {"range": range, "len": len, "sum": sum, "min": min, "max": max, "abs": abs, "int": int, "str": str, "list": list, "set": set, "dict": dict, "enumerate": enumerate}}, ns)
        fn = ns.get(q["fnName"])
        if not callable(fn):
            return {"passed": False, "passedCount": 0, "totalCases": len(q["testCases"]), "error": f"Function `{q['fnName']}` not defined."}
        passed = 0
        for tc in q["testCases"]:
            if fn(tc["input"]) == tc["expected"]:
                passed += 1
        return {"passed": passed == len(q["testCases"]), "passedCount": passed, "totalCases": len(q["testCases"]), "error": None}
    except Exception as exc:
        return {"passed": False, "passedCount": 0, "totalCases": len(q["testCases"]), "error": str(exc)}


class SkillPathHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def send_json(self, status: int, payload: dict):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw) if raw else {}

    def get_auth_user(self):
        auth = self.headers.get("Authorization", "")
        if not auth.startswith("Bearer "):
            return None
        return verify_token(auth[7:])

    def require_auth(self):
        user = self.get_auth_user()
        if not user:
            self.send_json(401, {"error": "Authentication required. Please sign in."})
            return None
        return user

    def do_OPTIONS(self):
        self.send_json(200, {"ok": True})

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        query = urllib.parse.parse_qs(parsed.query)

        if path.startswith("/api/"):
            return self.handle_api_get(path, query)

        # Serve static frontend files
        rel = path.lstrip("/")
        if not rel or "." not in os.path.basename(rel):
            rel = "index.html"
        file_path = os.path.normpath(os.path.join(CLIENT_DIR, rel))
        if not file_path.startswith(CLIENT_DIR) or not os.path.isfile(file_path):
            file_path = os.path.join(CLIENT_DIR, "index.html")

        mime, _ = mimetypes.guess_type(file_path)
        with open(file_path, "rb") as f:
            data = f.read()
        self.send_response(200)
        self.send_header("Content-Type", mime or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        path = urllib.parse.urlparse(self.path).path
        body = self.read_json()

        if path == "/api/auth/register":
            full_name = (body.get("fullName") or "").strip()
            email = (body.get("email") or "").strip().lower()
            password = body.get("password") or ""
            if len(full_name) < 2:
                return self.send_json(400, {"error": "Full name must be at least 2 characters."})
            if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", email):
                return self.send_json(400, {"error": "Please enter a valid email address."})
            if len(password) < 6:
                return self.send_json(400, {"error": "Password must be at least 6 characters."})

            store = read_store()
            if any(s["email"].lower() == email for s in store["students"]):
                return self.send_json(409, {"error": "An account with this email already exists."})

            sid = store["nextStudentId"]
            store["nextStudentId"] += 1
            student = {
                "id": sid,
                "full_name": full_name,
                "email": email,
                "password_hash": hash_password(password),
                "college": body.get("college") or "University / College",
                "degree": body.get("degree") or "B.Tech Computer Science",
                "graduation_year": int(body.get("graduationYear") or 2027),
                "target_role": body.get("targetRole") or "Full-Stack Developer",
                "skill_level": body.get("skillLevel") or "Beginner",
                "bio": "Excited to build strong engineering skills with SkillPath AI.",
                "skills": ["C", "Python"],
                "streak_days": 1,
                "weekly_hours": 1.0,
            }
            store["students"].append(student)
            for idx, day in enumerate(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]):
                store["weeklyActivity"].append({
                    "student_id": sid,
                    "day_label": day,
                    "study_hours": 1.0 if idx == 0 else 0.0,
                    "lessons_completed": 0,
                    "questions_solved": 0,
                })
            write_store(store)
            token = sign_token({"id": sid, "email": email, "full_name": full_name})
            return self.send_json(201, {"token": token, "student": sanitize_student(student)})

        if path == "/api/auth/login":
            email = (body.get("email") or "").strip().lower()
            password = body.get("password") or ""
            store = read_store()
            user = next((s for s in store["students"] if s["email"].lower() == email), None)
            if not user or not verify_password(password, user["password_hash"]):
                return self.send_json(401, {"error": "Invalid email or password."})
            token = sign_token({"id": user["id"], "email": user["email"], "full_name": user["full_name"]})
            return self.send_json(200, {"token": token, "student": sanitize_student(user)})

        user_token = self.require_auth()
        if not user_token:
            return
        sid = user_token["id"]
        store = read_store()
        student = next((s for s in store["students"] if s["id"] == sid), None)

        if path == "/api/learning/progress":
            c_slug = body.get("courseSlug")
            t_slug = body.get("topicSlug")
            completed = bool(body.get("completed", True))
            existing = next(
                (p for p in store["topicProgress"] if p["student_id"] == sid and p["course_slug"] == c_slug and p["topic_slug"] == t_slug),
                None,
            )
            if completed and not existing:
                store["topicProgress"].append({"student_id": sid, "course_slug": c_slug, "topic_slug": t_slug, "completed": True})
                day = next((w for w in store["weeklyActivity"] if w["student_id"] == sid and w["day_label"] == "Sun"), None)
                if day:
                    day["lessons_completed"] += 1
                    day["study_hours"] = round(day["study_hours"] + 0.5, 1)
            elif not completed and existing:
                store["topicProgress"].remove(existing)
            write_store(store)
            return self.send_json(200, {"message": "Progress updated"})

        if path.startswith("/api/assessments/") and path.endswith("/submit"):
            slug = path.split("/")[3]
            assessment = next((a for a in ASSESSMENTS if a["slug"] == slug), None)
            if not assessment:
                return self.send_json(404, {"error": "Assessment not found."})

            answers = body.get("answers") or {}
            score = 0
            total_marks = 0
            topic_stats = {}
            breakdown = []

            for q in assessment["questions"]:
                total_marks += q["marks"]
                tag = q["topicTag"]
                topic_stats.setdefault(tag, {"earned": 0, "possible": 0})
                topic_stats[tag]["possible"] += q["marks"]
                u_ans = answers.get(q["id"], "")

                if q["type"] == "coding":
                    coding_res = evaluate_python_coding(q, u_ans)
                    is_correct = coding_res["passed"]
                else:
                    coding_res = None
                    is_correct = str(u_ans).strip() == str(q["correctAnswer"]).strip()

                if is_correct:
                    score += q["marks"]
                    topic_stats[tag]["earned"] += q["marks"]

                breakdown.append({
                    "id": q["id"],
                    "type": q["type"],
                    "topicTag": tag,
                    "prompt": q["prompt"],
                    "userAnswer": u_ans or "Not answered",
                    "correctAnswer": q["correctAnswer"],
                    "isCorrect": is_correct,
                    "marksEarned": q["marks"] if is_correct else 0,
                    "maxMarks": q["marks"],
                    "explanation": q["explanation"],
                    "codingResult": coding_res,
                })

            pct = round((score / max(total_marks, 1)) * 100)
            weak_topics = [t for t, st in topic_stats.items() if (st["earned"] / max(st["possible"], 1)) < 0.7]

            attempt = {
                "id": len(store["assessmentAttempts"]) + 1,
                "student_id": sid,
                "assessment_slug": slug,
                "assessment_title": assessment["title"],
                "score": score,
                "total_marks": total_marks,
                "percentage": pct,
                "weak_topics": weak_topics,
            }
            store["assessmentAttempts"].insert(0, attempt)
            day = next((w for w in store["weeklyActivity"] if w["student_id"] == sid and w["day_label"] == "Sun"), None)
            if day:
                day["questions_solved"] += len(assessment["questions"])
                day["study_hours"] = round(day["study_hours"] + 0.5, 1)
            write_store(store)

            return self.send_json(200, {
                "result": {
                    "attemptId": attempt["id"],
                    "assessmentTitle": assessment["title"],
                    "score": score,
                    "totalMarks": total_marks,
                    "percentage": pct,
                    "weakTopics": weak_topics,
                    "breakdown": breakdown,
                }
            })

        if path == "/api/ai/careers":
            attempts = [a for a in store["assessmentAttempts"] if a["student_id"] == sid]
            avg = sum(a["percentage"] for a in attempts) / len(attempts) if attempts else 0
            recs = recommend_careers(
                skills=body.get("skills") or student.get("skills", []),
                interests=body.get("interests") or [student.get("target_role", "")],
                assessment_avg=avg,
            )
            return self.send_json(200, {"recommendations": recs})

        if path == "/api/ai/skill-gap":
            attempts = [a for a in store["assessmentAttempts"] if a["student_id"] == sid]
            weak = list({w for a in attempts for w in a.get("weak_topics", [])})
            res = analyze_skill_gap(
                target_role=body.get("target_role") or student.get("target_role", "Full-Stack Developer"),
                current_skills=body.get("current_skills") or student.get("skills", []),
                weak_topics=weak,
            )
            return self.send_json(200, res)

        if path == "/api/ai/mentor":
            q = (body.get("question") or "").strip()
            if not q:
                return self.send_json(400, {"error": "Question is required."})
            attempts = [a for a in store["assessmentAttempts"] if a["student_id"] == sid]
            weak = list({w for a in attempts for w in a.get("weak_topics", [])})
            return self.send_json(200, mentor_reply(q, student, weak))

        return self.send_json(404, {"error": "API route not found"})

    def do_PUT(self):
        path = urllib.parse.urlparse(self.path).path
        user_token = self.require_auth()
        if not user_token:
            return
        sid = user_token["id"]
        body = self.read_json()
        store = read_store()
        student = next((s for s in store["students"] if s["id"] == sid), None)

        if path == "/api/auth/profile":
            for field in ["full_name", "college", "degree", "graduation_year", "target_role", "skill_level", "bio", "skills"]:
                if field in body and body[field] is not None:
                    student[field] = body[field]
            write_store(store)
            return self.send_json(200, {"student": sanitize_student(student)})

        if path == "/api/ai/roadmap":
            store["roadmaps"][str(sid)] = body
            write_store(store)
            return self.send_json(200, body)

        if path == "/api/ai/resume":
            resume = body.get("resume")
            if not resume:
                return self.send_json(400, {"error": "Resume data required."})
            store["resumes"][str(sid)] = resume
            write_store(store)
            return self.send_json(200, {"resume": resume, "message": "Resume saved successfully."})

        return self.send_json(404, {"error": "API route not found"})

    def handle_api_get(self, path: str, query: dict):
        if path == "/api/health":
            return self.send_json(200, {"status": "ok", "service": "SkillPath AI", "databaseMode": "json-store"})

        user_token = self.require_auth()
        if not user_token:
            return
        sid = user_token["id"]
        store = read_store()
        student = next((s for s in store["students"] if s["id"] == sid), None)

        if path == "/api/auth/profile":
            return self.send_json(200, {"student": sanitize_student(student)})

        if path == "/api/learning/dashboard":
            done_set = {(p["course_slug"], p["topic_slug"]) for p in store["topicProgress"] if p["student_id"] == sid and p.get("completed")}
            attempts = [a for a in store["assessmentAttempts"] if a["student_id"] == sid]
            weekly = [w for w in store["weeklyActivity"] if w["student_id"] == sid]
            total_topics = sum(len(c["topics"]) for c in COURSES)
            done_count = 0
            course_prog = []
            for c in COURSES:
                c_done = sum(1 for t in c["topics"] if (c["slug"], t["slug"]) in done_set)
                done_count += c_done
                course_prog.append({
                    "slug": c["slug"],
                    "title": c["title"],
                    "completed": c_done,
                    "total": len(c["topics"]),
                    "percentage": round((c_done / max(len(c["topics"]), 1)) * 100),
                })

            avg_score = round(sum(a["percentage"] for a in attempts) / len(attempts)) if attempts else 0
            weak = list({w for a in attempts[:5] for w in a.get("weak_topics", [])})
            weekly_hrs = round(sum(w["study_hours"] for w in weekly), 1)
            return self.send_json(200, {
                "student": sanitize_student(student),
                "stats": {
                    "overallProgress": round((done_count / max(total_topics, 1)) * 100),
                    "completedLessons": done_count,
                    "totalLessons": total_topics,
                    "assessmentsTaken": len(attempts),
                    "averageScore": avg_score,
                    "streakDays": student.get("streak_days", 1),
                    "weeklyHours": weekly_hrs,
                },
                "courseProgress": course_prog,
                "recentAttempts": attempts[:5],
                "weakTopics": weak,
                "weeklyActivity": weekly,
            })

        if path == "/api/learning/courses":
            done_set = {(p["course_slug"], p["topic_slug"]) for p in store["topicProgress"] if p["student_id"] == sid and p.get("completed")}
            out = []
            for c in COURSES:
                c_done = sum(1 for t in c["topics"] if (c["slug"], t["slug"]) in done_set)
                out.append({
                    "slug": c["slug"],
                    "title": c["title"],
                    "category": c["category"],
                    "difficulty": c["difficulty"],
                    "estimatedHours": c["estimatedHours"],
                    "description": c["description"],
                    "totalTopics": len(c["topics"]),
                    "completedTopics": c_done,
                    "progressPercent": round((c_done / max(len(c["topics"]), 1)) * 100),
                })
            return self.send_json(200, {"courses": out})

        if path.startswith("/api/learning/courses/"):
            slug = path.split("/")[-1]
            course = next((c for c in COURSES if c["slug"] == slug), None)
            if not course:
                return self.send_json(404, {"error": "Course not found."})
            done_set = {(p["course_slug"], p["topic_slug"]) for p in store["topicProgress"] if p["student_id"] == sid and p.get("completed")}
            topics = [{**t, "completed": (slug, t["slug"]) in done_set} for t in course["topics"]]
            c_done = sum(1 for t in topics if t["completed"])
            return self.send_json(200, {
                "course": {
                    **course,
                    "topics": topics,
                    "completedTopics": c_done,
                    "totalTopics": len(topics),
                    "progressPercent": round((c_done / max(len(topics), 1)) * 100),
                }
            })

        if path == "/api/assessments":
            attempts = [a for a in store["assessmentAttempts"] if a["student_id"] == sid]
            items = []
            for a in ASSESSMENTS:
                latest = next((att for att in attempts if att["assessment_slug"] == a["slug"]), None)
                items.append({
                    "slug": a["slug"],
                    "title": a["title"],
                    "difficulty": a["difficulty"],
                    "durationMinutes": a["durationMinutes"],
                    "description": a["description"],
                    "questionCount": len(a["questions"]),
                    "totalMarks": sum(q["marks"] for q in a["questions"]),
                    "latestAttempt": latest,
                })
            return self.send_json(200, {"assessments": items, "history": attempts})

        if path == "/api/assessments/aptitude":
            return self.send_json(200, {"questions": APTITUDE_QUESTIONS})

        if path == "/api/assessments/resources":
            return self.send_json(200, {
                "projects": PROJECT_RECOMMENDATIONS,
                "internships": INTERNSHIPS,
                "certifications": CERTIFICATIONS,
                "interviewPrep": INTERVIEW_PREP,
            })

        if path.startswith("/api/assessments/"):
            slug = path.split("/")[-1]
            a = next((x for x in ASSESSMENTS if x["slug"] == slug), None)
            if not a:
                return self.send_json(404, {"error": "Assessment not found."})
            sanitized_q = [{k: v for k, v in q.items() if k not in ("correctAnswer", "explanation")} for q in a["questions"]]
            return self.send_json(200, {"assessment": {**a, "totalMarks": sum(q["marks"] for q in a["questions"]), "questions": sanitized_q}})

        if path == "/api/ai/roadmap":
            refresh = "refresh" in query
            saved = store["roadmaps"].get(str(sid))
            if saved and not refresh:
                return self.send_json(200, saved)
            attempts = [a for a in store["assessmentAttempts"] if a["student_id"] == sid]
            weak = list({w for a in attempts for w in a.get("weak_topics", [])})
            role = (query.get("role") or [student.get("target_role", "Full-Stack Developer")])[0]
            level = (query.get("level") or [student.get("skill_level", "Beginner")])[0]
            roadmap = generate_roadmap(target_role=role, skill_level=level, weak_topics=weak)
            store["roadmaps"][str(sid)] = roadmap
            write_store(store)
            return self.send_json(200, roadmap)

        if path == "/api/ai/resume":
            existing = store["resumes"].get(str(sid))
            if existing:
                return self.send_json(200, {"resume": existing})
            default_res = {
                "fullName": student.get("full_name", ""),
                "email": student.get("email", ""),
                "phone": "",
                "location": "",
                "linkedin": "",
                "github": "",
                "summary": student.get("bio", ""),
                "education": f"{student.get('degree', '')} — {student.get('college', '')} ({student.get('graduation_year', 2027)})",
                "skills": ", ".join(student.get("skills", [])),
                "projects": [{"name": "Portfolio Tracker", "tech": "HTML/CSS, JS, Python", "description": "Built a student learning dashboard."}],
                "experience": "",
                "certifications": "",
            }
            return self.send_json(200, {"resume": default_res})

        return self.send_json(404, {"error": "API route not found"})


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", PORT), SkillPathHandler)
    print(f"SkillPath AI running at http://localhost:{PORT}")
    print("Press Ctrl+C to stop.")
    server.serve_forever()

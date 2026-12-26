"""Skill Gap Analysis Engine for SkillPath AI."""

from career_recommendation.recommender import CAREER_PROFILES


def analyze_skill_gap(target_role, current_skills=None, weak_topics=None):
    """Compare student's current skills against target role benchmarks."""
    current_map = {}
    for item in (current_skills or []):
        if isinstance(item, dict):
            name = str(item.get("name", "")).strip()
            level = int(item.get("level", 50))
        else:
            name = str(item).strip()
            level = 65
        if name:
            current_map[name.lower()] = {"name": name, "level": max(0, min(100, level))}

    profile = next(
        (p for p in CAREER_PROFILES if p["title"].lower() == (target_role or "").lower() or p["id"] == target_role),
        CAREER_PROFILES[0],
    )

    skill_breakdown = []
    missing_skills = []
    strong_skills = []

    for req in profile["required_skills"]:
        req_low = req.lower()
        match = current_map.get(req_low)
        if not match:
            for k, v in current_map.items():
                if req_low in k or k in req_low:
                    match = v
                    break

        current_level = match["level"] if match else 15
        required_level = 80
        gap = max(0, required_level - current_level)

        status = "Strong" if current_level >= 75 else ("Developing" if current_level >= 45 else "Priority Gap")
        if status == "Priority Gap":
            missing_skills.append(req)
        elif status == "Strong":
            strong_skills.append(req)

        skill_breakdown.append({
            "skill": req,
            "current_level": current_level,
            "required_level": required_level,
            "gap": gap,
            "status": status,
        })

    readiness_score = round(
        sum(min(100, (s["current_level"] / s["required_level"]) * 100) for s in skill_breakdown)
        / max(len(skill_breakdown), 1)
    )

    recommendations = []
    for s in sorted(skill_breakdown, key=lambda x: x["gap"], reverse=True)[:4]:
        if s["gap"] > 0:
            recommendations.append(
                f"Focus on {s['skill']} (current {s['current_level']}% vs target {s['required_level']}%): complete structured lessons and 2 topic assessments."
            )

    if weak_topics:
        recommendations.append(
            f"Revise recent weak assessment topics: {', '.join(weak_topics[:3])}."
        )

    return {
        "target_role": profile["title"],
        "readiness_score": readiness_score,
        "strong_skills": strong_skills,
        "missing_skills": missing_skills,
        "skill_breakdown": skill_breakdown,
        "recommendations": recommendations,
    }

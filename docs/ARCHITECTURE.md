# SkillPath AI — System Architecture & API Reference

## Overview

SkillPath AI is a three-tier student learning and career guidance platform:

1. **Client (`client/`)**: React 18 + Vite single-page application with responsive sidebar navigation, interactive code lessons, assessment runner, and ATS resume builder.
2. **Backend API (`server/`)**: Node.js + Express REST API handling JWT authentication, curriculum delivery, assessment grading (including sandboxed coding challenge evaluation), and MySQL persistence (with an automatic local Demo Store fallback when MySQL is unavailable).
3. **AI Engine (`ai-engine/`)**: Python Flask microservice providing career match scoring, skill gap analysis, personalized 12-week roadmap generation, and AI Mentor responses.

## Core API Endpoints

- `GET /api/health` — Backend & database status
- `POST /api/auth/register` — Register student account
- `POST /api/auth/login` — Authenticate and receive JWT
- `GET /api/auth/profile` & `PUT /api/auth/profile` — Student profile
- `GET /api/learning/dashboard` — Dashboard stats, progress, and weekly activity
- `GET /api/learning/courses` & `GET /api/learning/courses/:slug` — Programming tracks
- `POST /api/learning/progress` — Mark topic completed/incomplete
- `GET /api/assessments`, `GET /api/assessments/:slug`, `POST /api/assessments/:slug/submit` — Assessments & grading
- `GET /api/assessments/aptitude` & `GET /api/assessments/resources` — Aptitude, projects, internships, certifications, interview prep
- `POST /api/ai/careers`, `POST /api/ai/skill-gap`, `GET/PUT /api/ai/roadmap`, `POST /api/ai/mentor`, `GET/PUT /api/ai/resume` — AI & Portfolio endpoints

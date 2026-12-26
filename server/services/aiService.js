const AI_ENGINE_URL = process.env.AI_ENGINE_URL || 'http://localhost:5001';

async function callPythonAI(endpoint, payload, fallbackFn) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const resp = await fetch(`${AI_ENGINE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (resp.ok) {
      return await resp.json();
    }
  } catch {
    // Fallback gracefully when Python AI Engine is offline
  }
  return fallbackFn(payload);
}

const FALLBACK_CAREERS = [
  {
    id: 'fullstack-developer',
    title: 'Full-Stack Developer',
    salary_range: '₹6 LPA – ₹18 LPA ($70k – $135k)',
    demand: 'Very High',
    required_skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'SQL', 'REST APIs', 'Git', 'Data Structures'],
    summary: 'Build end-to-end web applications covering responsive user interfaces, backend APIs, and relational databases.',
    top_companies: ['Atlassian', 'Razorpay', 'Swiggy', 'Microsoft', 'Zoho'],
    starter_project: 'Student Placement & Learning Tracker with React, Node.js, and MySQL',
  },
  {
    id: 'sde-backend',
    title: 'Software Development Engineer (SDE)',
    salary_range: '₹8 LPA – ₹24 LPA ($95k – $160k)',
    demand: 'Very High',
    required_skills: ['Data Structures', 'Algorithms', 'C++', 'Java', 'Python', 'SQL', 'System Design', 'OOP'],
    summary: 'Design scalable algorithms, distributed services, and high-throughput backend systems.',
    top_companies: ['Amazon', 'Google', 'Flipkart', 'Uber', 'Adobe'],
    starter_project: 'High-Speed URL Shortener & Rate Limiter with Caching',
  },
  {
    id: 'data-scientist-ai',
    title: 'Data Scientist / AI Engineer',
    salary_range: '₹7 LPA – ₹22 LPA ($85k – $155k)',
    demand: 'High',
    required_skills: ['Python', 'SQL', 'Statistics', 'Machine Learning', 'Pandas', 'Data Visualization', 'Algorithms'],
    summary: 'Analyze complex datasets, train predictive models, and deploy intelligent data-driven products.',
    top_companies: ['Fractal', 'NVIDIA', 'Walmart Global Tech', 'IBM'],
    starter_project: 'Student Career Readiness Predictor in Python',
  },
  {
    id: 'data-engineer',
    title: 'Database & Data Engineer',
    salary_range: '₹6.5 LPA – ₹19 LPA ($80k – $140k)',
    demand: 'High',
    required_skills: ['SQL', 'DBMS', 'Python', 'Data Modeling', 'ETL Pipelines', 'Indexing', 'Linux'],
    summary: 'Architect reliable data pipelines, optimize relational databases, and manage analytical warehouses.',
    top_companies: ['Snowflake', 'Databricks', 'Oracle', 'PhonePe'],
    starter_project: 'Automated E-Commerce Sales ETL Pipeline with MySQL & Python',
  },
];

function fallbackCareers({ skills = [], interests = [], assessment_avg = 0 }) {
  const skillSet = new Set(skills.map((s) => s.toLowerCase()));
  const interestSet = new Set(interests.map((i) => i.toLowerCase()));

  const recommendations = FALLBACK_CAREERS.map((c) => {
    const matched = c.required_skills.filter((r) => skillSet.has(r.toLowerCase()));
    const missing = c.required_skills.filter((r) => !matched.includes(r));
    const base = (matched.length / c.required_skills.length) * 75;
    const bonus = [...interestSet].some((i) => c.title.toLowerCase().includes(i)) ? 15 : 5;
    const perf = Math.min(10, (Number(assessment_avg) / 100) * 10);
    return {
      ...c,
      match_score: Math.round(Math.min(98, base + bonus + perf)),
      matched_skills: matched,
      missing_skills: missing,
    };
  }).sort((a, b) => b.match_score - a.match_score);

  return { recommendations };
}

function fallbackSkillGap({ target_role = 'Full-Stack Developer', current_skills = [], weak_topics = [] }) {
  const profile =
    FALLBACK_CAREERS.find((c) => c.title.toLowerCase() === target_role.toLowerCase()) || FALLBACK_CAREERS[0];

  const skillMap = new Map();
  current_skills.forEach((item) => {
    if (typeof item === 'string') skillMap.set(item.toLowerCase(), 65);
    else if (item && item.name) skillMap.set(item.name.toLowerCase(), Number(item.level || 50));
  });

  const skill_breakdown = profile.required_skills.map((req) => {
    const current_level = skillMap.get(req.toLowerCase()) ?? 20;
    const required_level = 80;
    const gap = Math.max(0, required_level - current_level);
    const status = current_level >= 75 ? 'Strong' : current_level >= 45 ? 'Developing' : 'Priority Gap';
    return { skill: req, current_level, required_level, gap, status };
  });

  const readiness_score = Math.round(
    skill_breakdown.reduce((acc, s) => acc + Math.min(100, (s.current_level / s.required_level) * 100), 0) /
      skill_breakdown.length
  );

  return {
    target_role: profile.title,
    readiness_score,
    strong_skills: skill_breakdown.filter((s) => s.status === 'Strong').map((s) => s.skill),
    missing_skills: skill_breakdown.filter((s) => s.status === 'Priority Gap').map((s) => s.skill),
    skill_breakdown,
    recommendations: [
      ...skill_breakdown
        .filter((s) => s.gap > 0)
        .slice(0, 3)
        .map((s) => `Prioritize ${s.skill} (${s.current_level}% -> ${s.required_level}%) through guided lessons and quizzes.`),
      ...(weak_topics.length ? [`Revise recent weak topics: ${weak_topics.slice(0, 3).join(', ')}.`] : []),
    ],
  };
}

function fallbackRoadmap({ target_role = 'Full-Stack Developer', skill_level = 'Beginner', weak_topics = [] }) {
  const phases = [
    {
      phase: 'Phase 1: Core Programming & Problem Solving',
      weeks: 'Weeks 1–3',
      focus: 'Solidify syntax, loops, functions, and memory fundamentals.',
      milestones: [
        { id: 'm1', title: 'Complete C or Python Fundamentals', link: '/learn/python-programming', completed: false },
        { id: 'm2', title: 'Pass Core Programming Assessment', link: '/assessments', completed: false },
      ],
    },
    {
      phase: 'Phase 2: Data Structures & Databases',
      weeks: 'Weeks 4–6',
      focus: 'Master Arrays, Sliding Window, Stacks, and SQL JOINs.',
      milestones: [
        { id: 'm3', title: 'Complete DSA Arrays & Trees Modules', link: '/learn/dsa', completed: false },
        { id: 'm4', title: 'Complete SQL & DBMS Normalization', link: '/learn/sql-dbms', completed: false },
      ],
    },
    {
      phase: 'Phase 3: Real-World Projects & Aptitude',
      weeks: 'Weeks 7–9',
      focus: 'Build portfolio-grade projects and sharpen quantitative reasoning.',
      milestones: [
        { id: 'm5', title: `Build a ${target_role} Capstone Project`, link: '/projects', completed: false },
        { id: 'm6', title: 'Complete Aptitude & Reasoning Drills', link: '/aptitude', completed: false },
      ],
    },
    {
      phase: 'Phase 4: Placement & Interview Readiness',
      weeks: 'Weeks 10–12',
      focus: 'Export ATS resume, practice Core CS interviews, and apply for internships.',
      milestones: [
        { id: 'm7', title: 'Generate ATS-Friendly Resume PDF', link: '/resume', completed: false },
        { id: 'm8', title: 'Review Interview Prep & Apply to Internships', link: '/resources', completed: false },
      ],
    },
  ];

  if (weak_topics.length) {
    phases[0].milestones.unshift({
      id: 'm-weak',
      title: `Priority Revision: ${weak_topics.slice(0, 2).join(', ')}`,
      link: '/learn',
      completed: false,
    });
  }

  return {
    target_role,
    skill_level,
    estimated_duration: skill_level === 'Beginner' ? '12 Weeks' : '8–10 Weeks',
    phases,
  };
}

function fallbackMentor({ question = '', student_context = {} }) {
  const q = question.toLowerCase();
  const name = (student_context.full_name || 'there').split(' ')[0];
  const role = student_context.target_role || 'Software Developer';

  let reply =
    `Hi ${name}! I'm your **SkillPath AI Mentor**. As you prepare for **${role}**, ask me about C/C++/Python/Java, DSA patterns, SQL queries, debugging, or career & resume advice.`;

  if (q.includes('pointer') || q.includes(' c ')) {
    reply = `In C, a pointer holds the memory address of another variable (\`int *p = &x;\`). Use \`&\` to get an address and \`*\` to dereference it. Always initialize pointers to \`NULL\` and \`free()\` any \`malloc\` memory.`;
  } else if (q.includes('dsa') || q.includes('sliding') || q.includes('array')) {
    reply = `To crack DSA for ${role}, master these high-yield patterns first: **Two Pointers**, **Sliding Window**, **Hash Maps**, **Stacks**, and **Tree DFS/BFS**. Check the DSA track and try the Sliding Window assessment!`;
  } else if (q.includes('sql') || q.includes('join') || q.includes('dbms')) {
    reply = `Remember: **INNER JOIN** keeps matching rows; **LEFT JOIN** keeps all left-table rows; **WHERE** filters rows before \`GROUP BY\`, while **HAVING** filters aggregated groups.`;
  } else if (q.includes('resume') || q.includes('interview') || q.includes('internship')) {
    reply = `Keep your ${role} resume to 1 page with 2–3 quantified projects, core CS skills (DSA, SQL, OOP), and verified free certifications. Use our **Resume Builder** to export a clean PDF.`;
  }

  return { reply, mode: 'demo' };
}

module.exports = {
  getCareerRecommendations: (payload) => callPythonAI('/api/ai/career-recommendations', payload, fallbackCareers),
  getSkillGapAnalysis: (payload) => callPythonAI('/api/ai/skill-gap', payload, fallbackSkillGap),
  getPersonalizedRoadmap: (payload) => callPythonAI('/api/ai/roadmap', payload, fallbackRoadmap),
  askMentor: (payload) => callPythonAI('/api/ai/mentor', payload, fallbackMentor),
};

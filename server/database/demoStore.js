const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const STORE_PATH = path.join(__dirname, 'demo_store.json');

function createInitialData() {
  const passwordHash = bcrypt.hashSync('Student@123', 10);
  return {
    nextStudentId: 2,
    students: [
      {
        id: 1,
        full_name: 'Arjun Mehta',
        email: 'arjun@skillpath.edu',
        password_hash: passwordHash,
        college: 'National Institute of Technology',
        degree: 'B.Tech Computer Science & Engineering',
        graduation_year: 2027,
        target_role: 'Full-Stack Developer',
        skill_level: 'Intermediate',
        bio: 'Computer science undergraduate passionate about backend engineering, data structures, and building practical web applications.',
        skills: ['C', 'Python', 'SQL', 'HTML/CSS', 'JavaScript', 'Data Structures'],
        streak_days: 9,
        weekly_hours: 14.5,
      },
    ],
    topicProgress: [
      { student_id: 1, course_slug: 'c-programming', topic_slug: 'variables-and-loops', completed: true, completed_at: '2026-12-20T10:00:00Z' },
      { student_id: 1, course_slug: 'c-programming', topic_slug: 'pointers-and-memory', completed: true, completed_at: '2026-12-21T11:30:00Z' },
      { student_id: 1, course_slug: 'python-programming', topic_slug: 'python-basics-functions', completed: true, completed_at: '2026-12-22T09:15:00Z' },
      { student_id: 1, course_slug: 'python-programming', topic_slug: 'lists-dicts-comprehensions', completed: true, completed_at: '2026-12-23T14:00:00Z' },
      { student_id: 1, course_slug: 'dsa', topic_slug: 'arrays-and-two-pointers', completed: true, completed_at: '2026-12-24T16:20:00Z' },
      { student_id: 1, course_slug: 'sql-dbms', topic_slug: 'select-joins-aggregations', completed: true, completed_at: '2026-12-25T15:10:00Z' },
    ],
    assessmentAttempts: [
      {
        id: 1,
        student_id: 1,
        assessment_slug: 'python-core-quiz',
        assessment_title: 'Python Fundamentals & Data Structures',
        score: 42,
        total_marks: 50,
        percentage: 84,
        weak_topics: ['Functions & Defaults'],
        created_at: '2026-12-22T15:00:00Z',
      },
      {
        id: 2,
        student_id: 1,
        assessment_slug: 'dsa-arrays-strings',
        assessment_title: 'DSA: Arrays, Sliding Window & Stacks',
        score: 34,
        total_marks: 50,
        percentage: 68,
        weak_topics: ['Sliding Window', 'Two Pointers'],
        created_at: '2026-12-24T17:30:00Z',
      },
      {
        id: 3,
        student_id: 1,
        assessment_slug: 'sql-joins-mastery',
        assessment_title: 'SQL Queries, Joins & Normalization',
        score: 32,
        total_marks: 35,
        percentage: 91,
        weak_topics: [],
        created_at: '2026-12-25T16:40:00Z',
      },
    ],
    roadmaps: {},
    resumes: {
      1: {
        fullName: 'Arjun Mehta',
        email: 'arjun@skillpath.edu',
        phone: '+91 98765 43210',
        location: 'Bengaluru, India',
        linkedin: 'linkedin.com/in/arjun-mehta',
        github: 'github.com/arjunmehta-dev',
        summary: 'Pre-final year Computer Science student with strong foundations in C, Python, SQL, and Data Structures, seeking Software Engineering internships.',
        education: 'B.Tech in Computer Science & Engineering — National Institute of Technology (2023 – 2027) | CGPA: 8.6/10',
        skills: 'C, C++, Python, JavaScript, React, Node.js, MySQL, Data Structures & Algorithms, Git',
        projects: [
          {
            name: 'SkillPath Study & Assessment Tracker',
            tech: 'React, Node.js, MySQL',
            description: 'Built a full-stack learning dashboard with JWT authentication, topic-wise quizzes, and weak-topic analytics.',
          },
          {
            name: 'Smart Expense & Budget CLI',
            tech: 'Python, SQLite',
            description: 'Developed a command-line budget manager with automated monthly CSV reports and category filtering.',
          },
        ],
        experience: 'Open Source Contributor — Fixed 4 beginner issues and improved documentation for a Python educational toolkit.',
        certifications: 'freeCodeCamp Relational Databases & SQL | HackerRank Python (Gold)',
      },
    },
    weeklyActivity: [
      { student_id: 1, day_label: 'Mon', study_hours: 2.0, lessons_completed: 1, questions_solved: 8 },
      { student_id: 1, day_label: 'Tue', study_hours: 1.5, lessons_completed: 1, questions_solved: 6 },
      { student_id: 1, day_label: 'Wed', study_hours: 2.5, lessons_completed: 2, questions_solved: 12 },
      { student_id: 1, day_label: 'Thu', study_hours: 1.8, lessons_completed: 1, questions_solved: 9 },
      { student_id: 1, day_label: 'Fri', study_hours: 2.2, lessons_completed: 1, questions_solved: 10 },
      { student_id: 1, day_label: 'Sat', study_hours: 3.0, lessons_completed: 2, questions_solved: 15 },
      { student_id: 1, day_label: 'Sun', study_hours: 1.5, lessons_completed: 1, questions_solved: 7 },
    ],
  };
}

function readStore() {
  if (!fs.existsSync(STORE_PATH)) {
    const initial = createInitialData();
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  const raw = fs.readFileSync(STORE_PATH, 'utf8');
  return JSON.parse(raw);
}

function writeStore(data) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = {
  readStore,
  writeStore,
};

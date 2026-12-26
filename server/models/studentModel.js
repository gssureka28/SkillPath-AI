const { getPool, isDemoMode } = require('../config/db');
const { readStore, writeStore } = require('../database/demoStore');

function parseJsonField(val, fallback) {
  if (!val) return fallback;
  if (typeof val === 'object') return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function sanitizeStudent(row) {
  if (!row) return null;
  const { password_hash, ...safe } = row;
  safe.skills = Array.isArray(row.skills) ? row.skills : parseJsonField(row.skills_json, []);
  delete safe.skills_json;
  return safe;
}

async function findByEmail(email) {
  const normalized = email.trim().toLowerCase();
  if (isDemoMode()) {
    const store = readStore();
    return store.students.find((s) => s.email.toLowerCase() === normalized) || null;
  }
  const [rows] = await getPool().query('SELECT * FROM students WHERE LOWER(email) = ? LIMIT 1', [normalized]);
  return rows[0] || null;
}

async function findById(id) {
  if (isDemoMode()) {
    const store = readStore();
    const student = store.students.find((s) => Number(s.id) === Number(id));
    return sanitizeStudent(student);
  }
  const [rows] = await getPool().query('SELECT * FROM students WHERE id = ? LIMIT 1', [id]);
  return sanitizeStudent(rows[0]);
}

async function createStudent({ fullName, email, passwordHash, college, degree, graduationYear, targetRole, skillLevel }) {
  const normalizedEmail = email.trim().toLowerCase();
  const defaultSkills = ['C', 'Python'];

  if (isDemoMode()) {
    const store = readStore();
    const id = store.nextStudentId++;
    const newStudent = {
      id,
      full_name: fullName.trim(),
      email: normalizedEmail,
      password_hash: passwordHash,
      college: college || 'University / College',
      degree: degree || 'B.Tech Computer Science',
      graduation_year: Number(graduationYear) || 2027,
      target_role: targetRole || 'Full-Stack Developer',
      skill_level: skillLevel || 'Beginner',
      bio: 'Excited to build strong engineering skills with SkillPath AI.',
      skills: defaultSkills,
      streak_days: 1,
      weekly_hours: 1.0,
    };
    store.students.push(newStudent);
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((day, idx) => {
      store.weeklyActivity.push({
        student_id: id,
        day_label: day,
        study_hours: idx === 0 ? 1.0 : 0,
        lessons_completed: 0,
        questions_solved: 0,
      });
    });
    writeStore(store);
    return sanitizeStudent(newStudent);
  }

  const [result] = await getPool().query(
    `INSERT INTO students (full_name, email, password_hash, college, degree, graduation_year, target_role, skill_level, skills_json, bio)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      fullName.trim(),
      normalizedEmail,
      passwordHash,
      college || 'University / College',
      degree || 'B.Tech Computer Science',
      Number(graduationYear) || 2027,
      targetRole || 'Full-Stack Developer',
      skillLevel || 'Beginner',
      JSON.stringify(defaultSkills),
      'Excited to build strong engineering skills with SkillPath AI.',
    ]
  );
  return findById(result.insertId);
}

async function updateStudent(id, updates) {
  if (isDemoMode()) {
    const store = readStore();
    const idx = store.students.findIndex((s) => Number(s.id) === Number(id));
    if (idx === -1) return null;
    const current = store.students[idx];
    store.students[idx] = {
      ...current,
      full_name: updates.full_name ?? current.full_name,
      college: updates.college ?? current.college,
      degree: updates.degree ?? current.degree,
      graduation_year: updates.graduation_year ? Number(updates.graduation_year) : current.graduation_year,
      target_role: updates.target_role ?? current.target_role,
      skill_level: updates.skill_level ?? current.skill_level,
      bio: updates.bio ?? current.bio,
      skills: Array.isArray(updates.skills) ? updates.skills : current.skills,
    };
    writeStore(store);
    return sanitizeStudent(store.students[idx]);
  }

  const existing = await findById(id);
  if (!existing) return null;
  await getPool().query(
    `UPDATE students SET full_name = ?, college = ?, degree = ?, graduation_year = ?, target_role = ?, skill_level = ?, bio = ?, skills_json = ? WHERE id = ?`,
    [
      updates.full_name ?? existing.full_name,
      updates.college ?? existing.college,
      updates.degree ?? existing.degree,
      Number(updates.graduation_year || existing.graduation_year),
      updates.target_role ?? existing.target_role,
      updates.skill_level ?? existing.skill_level,
      updates.bio ?? existing.bio,
      JSON.stringify(Array.isArray(updates.skills) ? updates.skills : existing.skills),
      id,
    ]
  );
  return findById(id);
}

async function getTopicProgress(studentId) {
  if (isDemoMode()) {
    const store = readStore();
    return store.topicProgress.filter((p) => Number(p.student_id) === Number(studentId) && p.completed);
  }
  const [rows] = await getPool().query(
    'SELECT course_slug, topic_slug, completed, completed_at FROM student_topic_progress WHERE student_id = ? AND completed = TRUE',
    [studentId]
  );
  return rows;
}

async function setTopicCompleted(studentId, courseSlug, topicSlug, completed = true) {
  if (isDemoMode()) {
    const store = readStore();
    const idx = store.topicProgress.findIndex(
      (p) => Number(p.student_id) === Number(studentId) && p.course_slug === courseSlug && p.topic_slug === topicSlug
    );
    if (completed) {
      if (idx === -1) {
        store.topicProgress.push({
          student_id: Number(studentId),
          course_slug: courseSlug,
          topic_slug: topicSlug,
          completed: true,
          completed_at: new Date().toISOString(),
        });
      } else {
        store.topicProgress[idx].completed = true;
      }
      const today = store.weeklyActivity.find((w) => Number(w.student_id) === Number(studentId) && w.day_label === 'Sun')
        || store.weeklyActivity.find((w) => Number(w.student_id) === Number(studentId));
      if (today) {
        today.lessons_completed += 1;
        today.study_hours = Number((Number(today.study_hours) + 0.5).toFixed(1));
      }
    } else if (idx !== -1) {
      store.topicProgress.splice(idx, 1);
    }
    writeStore(store);
    return getTopicProgress(studentId);
  }

  if (completed) {
    await getPool().query(
      `INSERT INTO student_topic_progress (student_id, course_slug, topic_slug, completed)
       VALUES (?, ?, ?, TRUE) ON DUPLICATE KEY UPDATE completed = TRUE, completed_at = CURRENT_TIMESTAMP`,
      [studentId, courseSlug, topicSlug]
    );
  } else {
    await getPool().query(
      'DELETE FROM student_topic_progress WHERE student_id = ? AND course_slug = ? AND topic_slug = ?',
      [studentId, courseSlug, topicSlug]
    );
  }
  return getTopicProgress(studentId);
}

async function getAssessmentAttempts(studentId) {
  if (isDemoMode()) {
    const store = readStore();
    return store.assessmentAttempts
      .filter((a) => Number(a.student_id) === Number(studentId))
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }
  const [rows] = await getPool().query(
    'SELECT id, assessment_slug, assessment_title, score, total_marks, percentage, weak_topics_json, created_at FROM assessment_attempts WHERE student_id = ? ORDER BY created_at DESC',
    [studentId]
  );
  return rows.map((r) => ({
    ...r,
    weak_topics: parseJsonField(r.weak_topics_json, []),
  }));
}

async function saveAssessmentAttempt(studentId, attempt) {
  if (isDemoMode()) {
    const store = readStore();
    const record = {
      id: store.assessmentAttempts.length + 1,
      student_id: Number(studentId),
      assessment_slug: attempt.assessment_slug,
      assessment_title: attempt.assessment_title,
      score: attempt.score,
      total_marks: attempt.total_marks,
      percentage: attempt.percentage,
      weak_topics: attempt.weak_topics || [],
      created_at: new Date().toISOString(),
    };
    store.assessmentAttempts.unshift(record);
    const today = store.weeklyActivity.find((w) => Number(w.student_id) === Number(studentId) && w.day_label === 'Sun');
    if (today) {
      today.questions_solved += attempt.question_count || 4;
      today.study_hours = Number((Number(today.study_hours) + 0.5).toFixed(1));
    }
    writeStore(store);
    return record;
  }

  const [result] = await getPool().query(
    `INSERT INTO assessment_attempts (student_id, assessment_slug, assessment_title, score, total_marks, percentage, weak_topics_json, answers_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      studentId,
      attempt.assessment_slug,
      attempt.assessment_title,
      attempt.score,
      attempt.total_marks,
      attempt.percentage,
      JSON.stringify(attempt.weak_topics || []),
      JSON.stringify(attempt.answers || {}),
    ]
  );
  return { id: result.insertId, ...attempt, created_at: new Date().toISOString() };
}

async function getWeeklyActivity(studentId) {
  if (isDemoMode()) {
    const store = readStore();
    const items = store.weeklyActivity.filter((w) => Number(w.student_id) === Number(studentId));
    return items.length
      ? items
      : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => ({
          day_label: d,
          study_hours: 0,
          lessons_completed: 0,
          questions_solved: 0,
        }));
  }
  const [rows] = await getPool().query(
    'SELECT day_label, study_hours, lessons_completed, questions_solved FROM weekly_activity WHERE student_id = ?',
    [studentId]
  );
  return rows;
}

async function getSavedRoadmap(studentId) {
  if (isDemoMode()) {
    const store = readStore();
    return store.roadmaps[studentId] || null;
  }
  const [rows] = await getPool().query('SELECT * FROM roadmaps WHERE student_id = ? LIMIT 1', [studentId]);
  if (!rows[0]) return null;
  return {
    target_role: rows[0].target_role,
    skill_level: rows[0].skill_level,
    phases: parseJsonField(rows[0].phases_json, []),
  };
}

async function saveRoadmap(studentId, roadmapData) {
  if (isDemoMode()) {
    const store = readStore();
    store.roadmaps[studentId] = roadmapData;
    writeStore(store);
    return roadmapData;
  }
  const existing = await getSavedRoadmap(studentId);
  if (existing) {
    await getPool().query('UPDATE roadmaps SET target_role = ?, skill_level = ?, phases_json = ? WHERE student_id = ?', [
      roadmapData.target_role,
      roadmapData.skill_level,
      JSON.stringify(roadmapData.phases),
      studentId,
    ]);
  } else {
    await getPool().query('INSERT INTO roadmaps (student_id, target_role, skill_level, phases_json) VALUES (?, ?, ?, ?)', [
      studentId,
      roadmapData.target_role,
      roadmapData.skill_level,
      JSON.stringify(roadmapData.phases),
    ]);
  }
  return roadmapData;
}

async function getResume(studentId) {
  if (isDemoMode()) {
    const store = readStore();
    return store.resumes[studentId] || null;
  }
  const [rows] = await getPool().query('SELECT resume_json FROM resumes WHERE student_id = ? LIMIT 1', [studentId]);
  return rows[0] ? parseJsonField(rows[0].resume_json, null) : null;
}

async function saveResume(studentId, resumeData) {
  if (isDemoMode()) {
    const store = readStore();
    store.resumes[studentId] = resumeData;
    writeStore(store);
    return resumeData;
  }
  await getPool().query(
    `INSERT INTO resumes (student_id, resume_json) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE resume_json = VALUES(resume_json)`,
    [studentId, JSON.stringify(resumeData)]
  );
  return resumeData;
}

module.exports = {
  findByEmail,
  findById,
  createStudent,
  updateStudent,
  getTopicProgress,
  setTopicCompleted,
  getAssessmentAttempts,
  saveAssessmentAttempt,
  getWeeklyActivity,
  getSavedRoadmap,
  saveRoadmap,
  getResume,
  saveResume,
};

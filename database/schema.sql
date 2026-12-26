-- SkillPath AI - MySQL Database Schema
-- Tagline: Learn Skills. Build Your Future.

CREATE DATABASE IF NOT EXISTS skillpath_ai
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE skillpath_ai;

-- 1. Students table
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  college VARCHAR(180) DEFAULT '',
  degree VARCHAR(120) DEFAULT 'B.Tech Computer Science',
  graduation_year INT DEFAULT 2027,
  target_role VARCHAR(120) DEFAULT 'Full-Stack Developer',
  skill_level ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
  bio TEXT,
  skills_json JSON,
  streak_days INT DEFAULT 1,
  weekly_hours DECIMAL(5,1) DEFAULT 0.0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Programming courses
CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(60) NOT NULL UNIQUE,
  title VARCHAR(120) NOT NULL,
  category VARCHAR(80) NOT NULL,
  difficulty ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
  description TEXT NOT NULL,
  estimated_hours INT DEFAULT 12,
  sort_order INT DEFAULT 0
);

-- 3. Topics per course
CREATE TABLE IF NOT EXISTS topics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  slug VARCHAR(100) NOT NULL,
  title VARCHAR(160) NOT NULL,
  explanation TEXT NOT NULL,
  code_example TEXT NOT NULL,
  expected_output TEXT NOT NULL,
  practice_questions_json JSON,
  sort_order INT DEFAULT 0,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  UNIQUE KEY unique_course_topic (course_id, slug)
);

-- 4. Student topic completion progress
CREATE TABLE IF NOT EXISTS student_topic_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  course_slug VARCHAR(60) NOT NULL,
  topic_slug VARCHAR(100) NOT NULL,
  completed BOOLEAN DEFAULT TRUE,
  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  UNIQUE KEY unique_student_topic (student_id, course_slug, topic_slug)
);

-- 5. Assessments
CREATE TABLE IF NOT EXISTS assessments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(80) NOT NULL UNIQUE,
  title VARCHAR(160) NOT NULL,
  course_slug VARCHAR(60) NOT NULL,
  topic_slug VARCHAR(100) DEFAULT NULL,
  difficulty ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
  duration_minutes INT DEFAULT 20,
  total_marks INT DEFAULT 50,
  description TEXT
);

-- 6. Assessment questions
CREATE TABLE IF NOT EXISTS assessment_questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  assessment_id INT NOT NULL,
  question_type ENUM('mcq', 'output', 'debugging', 'coding') NOT NULL,
  topic_tag VARCHAR(100) NOT NULL,
  prompt TEXT NOT NULL,
  code_snippet TEXT,
  options_json JSON,
  correct_answer TEXT NOT NULL,
  explanation TEXT NOT NULL,
  marks INT DEFAULT 10,
  FOREIGN KEY (assessment_id) REFERENCES assessments(id) ON DELETE CASCADE
);

-- 7. Assessment attempts
CREATE TABLE IF NOT EXISTS assessment_attempts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  assessment_slug VARCHAR(80) NOT NULL,
  assessment_title VARCHAR(160) NOT NULL,
  score INT NOT NULL,
  total_marks INT NOT NULL,
  percentage DECIMAL(5,2) NOT NULL,
  weak_topics_json JSON,
  answers_json JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 8. Personalized roadmaps
CREATE TABLE IF NOT EXISTS roadmaps (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  target_role VARCHAR(120) NOT NULL,
  skill_level VARCHAR(40) NOT NULL,
  phases_json JSON NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 9. Student resumes
CREATE TABLE IF NOT EXISTS resumes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL UNIQUE,
  resume_json JSON NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 10. AI Mentor chat history
CREATE TABLE IF NOT EXISTS mentor_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  sender ENUM('student', 'mentor') NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 11. Weekly activity log
CREATE TABLE IF NOT EXISTS weekly_activity (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  day_label VARCHAR(16) NOT NULL,
  study_hours DECIMAL(4,1) DEFAULT 0.0,
  lessons_completed INT DEFAULT 0,
  questions_solved INT DEFAULT 0,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- SkillPath AI - Seed Data
USE skillpath_ai;

-- Sample Student (Password: Student@123)
INSERT INTO students (
  full_name, email, password_hash, college, degree, graduation_year,
  target_role, skill_level, bio, skills_json, streak_days, weekly_hours
) VALUES (
  'Arjun Mehta',
  'arjun@skillpath.edu',
  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'National Institute of Technology',
  'B.Tech Computer Science & Engineering',
  2027,
  'Full-Stack Developer',
  'Intermediate',
  'Computer science undergraduate passionate about backend engineering, data structures, and building practical web applications.',
  JSON_ARRAY('C', 'Python', 'SQL', 'HTML/CSS', 'JavaScript', 'Data Structures'),
  9,
  14.5
) ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

-- Courses
INSERT INTO courses (slug, title, category, difficulty, description, estimated_hours, sort_order) VALUES
('c-programming', 'C Programming', 'Core Systems', 'Beginner', 'Master memory, pointers, arrays, structures, and low-level problem solving in C.', 14, 1),
('cpp-programming', 'C++ Programming', 'Systems & Competitive', 'Intermediate', 'Learn Object-Oriented Programming, STL containers, iterators, and fast algorithms in C++.', 16, 2),
('python-programming', 'Python Programming', 'General & AI', 'Beginner', 'Write clean, Pythonic code covering data structures, OOP, file handling, and modules.', 12, 3),
('java-programming', 'Java Programming', 'Enterprise & Backend', 'Intermediate', 'Build strong foundations in JVM, OOP, Collections Framework, and exception handling.', 16, 4),
('dsa', 'Data Structures & Algorithms', 'Problem Solving', 'Intermediate', 'Crack technical interviews with Arrays, Linked Lists, Stacks, Trees, Graphs, and DP.', 24, 5),
('sql-dbms', 'SQL & DBMS', 'Databases', 'Beginner', 'Design normalized schemas, write complex JOINs, aggregations, indexing, and transactions.', 12, 6)
ON DUPLICATE KEY UPDATE title = VALUES(title);

-- Sample Progress for Arjun Mehta (id = 1)
INSERT IGNORE INTO student_topic_progress (student_id, course_slug, topic_slug, completed) VALUES
(1, 'c-programming', 'variables-and-loops', TRUE),
(1, 'c-programming', 'pointers-and-memory', TRUE),
(1, 'python-programming', 'python-basics-functions', TRUE),
(1, 'python-programming', 'lists-dicts-comprehensions', TRUE),
(1, 'dsa', 'arrays-and-two-pointers', TRUE),
(1, 'sql-dbms', 'select-joins-aggregations', TRUE);

-- Sample Assessment Attempts for Arjun Mehta
INSERT INTO assessment_attempts (
  student_id, assessment_slug, assessment_title, score, total_marks, percentage, weak_topics_json, answers_json
) VALUES
(1, 'python-core-quiz', 'Python Fundamentals & Data Structures', 42, 50, 84.00, JSON_ARRAY('Decorators & Generators'), JSON_OBJECT('summary', 'Strong grasp of lists, dicts, and functions')),
(1, 'dsa-arrays-strings', 'DSA: Arrays, Strings & Two Pointers', 34, 50, 68.00, JSON_ARRAY('Sliding Window', 'Prefix Sums'), JSON_OBJECT('summary', 'Good base; practice sliding window edge cases')),
(1, 'sql-joins-mastery', 'SQL Queries, Joins & Normalization', 45, 50, 90.00, JSON_ARRAY(), JSON_OBJECT('summary', 'Excellent command of INNER/LEFT JOIN and GROUP BY'));

-- Sample Weekly Activity
INSERT INTO weekly_activity (student_id, day_label, study_hours, lessons_completed, questions_solved) VALUES
(1, 'Mon', 2.0, 1, 8),
(1, 'Tue', 1.5, 1, 6),
(1, 'Wed', 2.5, 2, 12),
(1, 'Thu', 1.8, 1, 9),
(1, 'Fri', 2.2, 1, 10),
(1, 'Sat', 3.0, 2, 15),
(1, 'Sun', 1.5, 1, 7);

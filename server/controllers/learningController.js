const { COURSES } = require('../database/curriculumData');
const studentModel = require('../models/studentModel');

async function getCourses(req, res) {
  try {
    const progress = req.user ? await studentModel.getTopicProgress(req.user.id) : [];
    const completedSet = new Set(progress.map((p) => `${p.course_slug}::${p.topic_slug}`));

    const coursesWithProgress = COURSES.map((course) => {
      const completedCount = course.topics.filter((t) => completedSet.has(`${course.slug}::${t.slug}`)).length;
      const totalTopics = course.topics.length;
      return {
        slug: course.slug,
        title: course.title,
        category: course.category,
        difficulty: course.difficulty,
        estimatedHours: course.estimatedHours,
        description: course.description,
        totalTopics,
        completedTopics: completedCount,
        progressPercent: Math.round((completedCount / Math.max(totalTopics, 1)) * 100),
        topics: course.topics.map((t) => ({
          slug: t.slug,
          title: t.title,
          completed: completedSet.has(`${course.slug}::${t.slug}`),
        })),
      };
    });

    res.json({ courses: coursesWithProgress });
  } catch (err) {
    console.error('getCourses error:', err);
    res.status(500).json({ error: 'Failed to load courses.' });
  }
}

async function getCourseBySlug(req, res) {
  try {
    const course = COURSES.find((c) => c.slug === req.params.slug);
    if (!course) {
      return res.status(404).json({ error: 'Course not found.' });
    }

    const progress = req.user ? await studentModel.getTopicProgress(req.user.id) : [];
    const completedSet = new Set(progress.map((p) => `${p.course_slug}::${p.topic_slug}`));

    const enrichedTopics = course.topics.map((t) => ({
      ...t,
      completed: completedSet.has(`${course.slug}::${t.slug}`),
    }));

    const completedTopics = enrichedTopics.filter((t) => t.completed).length;
    res.json({
      course: {
        ...course,
        topics: enrichedTopics,
        completedTopics,
        totalTopics: enrichedTopics.length,
        progressPercent: Math.round((completedTopics / Math.max(enrichedTopics.length, 1)) * 100),
      },
    });
  } catch (err) {
    console.error('getCourseBySlug error:', err);
    res.status(500).json({ error: 'Failed to load course details.' });
  }
}

async function toggleTopicProgress(req, res) {
  try {
    const { courseSlug, topicSlug, completed = true } = req.body;
    if (!courseSlug || !topicSlug) {
      return res.status(400).json({ error: 'courseSlug and topicSlug are required.' });
    }

    const progress = await studentModel.setTopicCompleted(req.user.id, courseSlug, topicSlug, Boolean(completed));
    res.json({ message: 'Progress updated', progress });
  } catch (err) {
    console.error('toggleTopicProgress error:', err);
    res.status(500).json({ error: 'Failed to update topic progress.' });
  }
}

async function getDashboard(req, res) {
  try {
    const student = await studentModel.findById(req.user.id);
    const progress = await studentModel.getTopicProgress(req.user.id);
    const attempts = await studentModel.getAssessmentAttempts(req.user.id);
    const weeklyActivity = await studentModel.getWeeklyActivity(req.user.id);

    const completedSet = new Set(progress.map((p) => `${p.course_slug}::${p.topic_slug}`));
    let totalTopics = 0;
    let totalCompleted = 0;

    const courseProgress = COURSES.map((c) => {
      totalTopics += c.topics.length;
      const done = c.topics.filter((t) => completedSet.has(`${c.slug}::${t.slug}`)).length;
      totalCompleted += done;
      return {
        slug: c.slug,
        title: c.title,
        completed: done,
        total: c.topics.length,
        percentage: Math.round((done / Math.max(c.topics.length, 1)) * 100),
      };
    });

    const overallProgress = Math.round((totalCompleted / Math.max(totalTopics, 1)) * 100);
    const avgScore = attempts.length
      ? Math.round(attempts.reduce((sum, a) => sum + Number(a.percentage), 0) / attempts.length)
      : 0;

    const weakTopicsSet = new Set();
    attempts.slice(0, 5).forEach((a) => {
      (a.weak_topics || []).forEach((w) => weakTopicsSet.add(w));
    });

    const totalWeeklyHours = Number(
      weeklyActivity.reduce((sum, d) => sum + Number(d.study_hours || 0), 0).toFixed(1)
    );

    res.json({
      student,
      stats: {
        overallProgress,
        completedLessons: totalCompleted,
        totalLessons: totalTopics,
        assessmentsTaken: attempts.length,
        averageScore: avgScore,
        streakDays: student?.streak_days || 1,
        weeklyHours: totalWeeklyHours,
      },
      courseProgress,
      recentAttempts: attempts.slice(0, 5),
      weakTopics: [...weakTopicsSet],
      weeklyActivity,
    });
  } catch (err) {
    console.error('getDashboard error:', err);
    res.status(500).json({ error: 'Failed to load dashboard data.' });
  }
}

module.exports = {
  getCourses,
  getCourseBySlug,
  toggleTopicProgress,
  getDashboard,
};

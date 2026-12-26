const aiService = require('../services/aiService');
const studentModel = require('../models/studentModel');

async function getCareerRecommendations(req, res) {
  try {
    const student = await studentModel.findById(req.user.id);
    const attempts = await studentModel.getAssessmentAttempts(req.user.id);
    const avgScore = attempts.length
      ? attempts.reduce((s, a) => s + Number(a.percentage), 0) / attempts.length
      : 0;

    const skills = req.body.skills || student?.skills || [];
    const interests = req.body.interests || [student?.target_role || ''];
    const data = await aiService.getCareerRecommendations({
      skills,
      interests,
      assessment_avg: avgScore,
    });
    res.json(data);
  } catch (err) {
    console.error('getCareerRecommendations error:', err);
    res.status(500).json({ error: 'Failed to generate career recommendations.' });
  }
}

async function getSkillGap(req, res) {
  try {
    const student = await studentModel.findById(req.user.id);
    const attempts = await studentModel.getAssessmentAttempts(req.user.id);
    const weakTopics = [...new Set(attempts.flatMap((a) => a.weak_topics || []))];

    const target_role = req.body.target_role || student?.target_role || 'Full-Stack Developer';
    const current_skills = req.body.current_skills || student?.skills || [];

    const data = await aiService.getSkillGapAnalysis({
      target_role,
      current_skills,
      weak_topics: weakTopics,
    });
    res.json(data);
  } catch (err) {
    console.error('getSkillGap error:', err);
    res.status(500).json({ error: 'Failed to analyze skill gap.' });
  }
}

async function getRoadmap(req, res) {
  try {
    const saved = await studentModel.getSavedRoadmap(req.user.id);
    if (saved && !req.query.refresh) {
      return res.json(saved);
    }

    const student = await studentModel.findById(req.user.id);
    const attempts = await studentModel.getAssessmentAttempts(req.user.id);
    const weakTopics = [...new Set(attempts.flatMap((a) => a.weak_topics || []))];

    const roadmap = await aiService.getPersonalizedRoadmap({
      target_role: req.query.role || student?.target_role || 'Full-Stack Developer',
      skill_level: req.query.level || student?.skill_level || 'Beginner',
      weak_topics: weakTopics,
    });

    await studentModel.saveRoadmap(req.user.id, roadmap);
    res.json(roadmap);
  } catch (err) {
    console.error('getRoadmap error:', err);
    res.status(500).json({ error: 'Failed to load personalized roadmap.' });
  }
}

async function updateRoadmap(req, res) {
  try {
    const { target_role, skill_level, phases } = req.body;
    if (!phases || !Array.isArray(phases)) {
      return res.status(400).json({ error: 'Valid roadmap phases are required.' });
    }
    const saved = await studentModel.saveRoadmap(req.user.id, {
      target_role: target_role || 'Full-Stack Developer',
      skill_level: skill_level || 'Beginner',
      phases,
    });
    res.json(saved);
  } catch (err) {
    console.error('updateRoadmap error:', err);
    res.status(500).json({ error: 'Failed to save roadmap progress.' });
  }
}

async function mentorChat(req, res) {
  try {
    const { question } = req.body;
    if (!question || !question.trim()) {
      return res.status(400).json({ error: 'Please enter a question for the AI Mentor.' });
    }

    const student = await studentModel.findById(req.user.id);
    const attempts = await studentModel.getAssessmentAttempts(req.user.id);
    const weakTopics = [...new Set(attempts.flatMap((a) => a.weak_topics || []))];

    const data = await aiService.askMentor({
      question: question.trim(),
      student_context: {
        full_name: student?.full_name,
        target_role: student?.target_role,
        skill_level: student?.skill_level,
        weak_topics: weakTopics,
      },
    });
    res.json(data);
  } catch (err) {
    console.error('mentorChat error:', err);
    res.status(500).json({ error: 'AI Mentor is temporarily unavailable.' });
  }
}

async function getResume(req, res) {
  try {
    const student = await studentModel.findById(req.user.id);
    const existing = await studentModel.getResume(req.user.id);
    if (existing) {
      return res.json({ resume: existing });
    }

    const defaultResume = {
      fullName: student?.full_name || '',
      email: student?.email || '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      summary: student?.bio || '',
      education: `${student?.degree || 'B.Tech Computer Science'} — ${student?.college || 'University'} (${student?.graduation_year || 2027})`,
      skills: (student?.skills || []).join(', '),
      projects: [
        {
          name: 'Portfolio & Learning Tracker',
          tech: 'React, Node.js, MySQL',
          description: 'Developed a responsive web application to track coding lessons and assessment performance.',
        },
      ],
      experience: '',
      certifications: '',
    };
    res.json({ resume: defaultResume });
  } catch (err) {
    console.error('getResume error:', err);
    res.status(500).json({ error: 'Failed to load resume.' });
  }
}

async function saveResume(req, res) {
  try {
    const { resume } = req.body;
    if (!resume || !resume.fullName) {
      return res.status(400).json({ error: 'Resume full name is required.' });
    }
    const saved = await studentModel.saveResume(req.user.id, resume);
    res.json({ resume: saved, message: 'Resume saved successfully.' });
  } catch (err) {
    console.error('saveResume error:', err);
    res.status(500).json({ error: 'Failed to save resume.' });
  }
}

module.exports = {
  getCareerRecommendations,
  getSkillGap,
  getRoadmap,
  updateRoadmap,
  mentorChat,
  getResume,
  saveResume,
};

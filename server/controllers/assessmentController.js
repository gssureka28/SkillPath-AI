const vm = require('vm');
const {
  ASSESSMENTS,
  APTITUDE_QUESTIONS,
  PROJECT_RECOMMENDATIONS,
  INTERNSHIP_AND_CERTIFICATIONS,
  INTERVIEW_PREP_DATA,
} = require('../database/assessmentData');
const studentModel = require('../models/studentModel');

function evaluateCodingQuestion(q, submittedCode) {
  if (!submittedCode || !submittedCode.trim()) {
    return { passed: false, passedCount: 0, totalCases: q.testCases.length, error: 'No code submitted.' };
  }

  try {
    const sandbox = {};
    const script = new vm.Script(`${submittedCode}\n;globalThis.__targetFn = typeof ${q.fnName} === 'function' ? ${q.fnName} : null;`);
    const context = vm.createContext(sandbox);
    script.runInContext(context, { timeout: 150 });

    if (typeof context.__targetFn !== 'function') {
      return {
        passed: false,
        passedCount: 0,
        totalCases: q.testCases.length,
        error: `Function \`${q.fnName}\` not found.`,
      };
    }

    let passedCount = 0;
    for (const tc of q.testCases) {
      const output = context.__targetFn(tc.input);
      if (JSON.stringify(output) === JSON.stringify(tc.expected)) {
        passedCount++;
      }
    }

    return {
      passed: passedCount === q.testCases.length,
      passedCount,
      totalCases: q.testCases.length,
      error: null,
    };
  } catch (err) {
    return {
      passed: false,
      passedCount: 0,
      totalCases: q.testCases.length,
      error: err.message || 'Runtime error',
    };
  }
}

async function getAssessments(req, res) {
  try {
    const attempts = req.user ? await studentModel.getAssessmentAttempts(req.user.id) : [];
    const list = ASSESSMENTS.map((a) => {
      const totalMarks = a.questions.reduce((s, q) => s + q.marks, 0);
      const latest = attempts.find((att) => att.assessment_slug === a.slug);
      return {
        slug: a.slug,
        title: a.title,
        courseSlug: a.courseSlug,
        topicSlug: a.topicSlug,
        difficulty: a.difficulty,
        durationMinutes: a.durationMinutes,
        description: a.description,
        questionCount: a.questions.length,
        totalMarks,
        latestAttempt: latest || null,
      };
    });
    res.json({ assessments: list, history: attempts });
  } catch (err) {
    console.error('getAssessments error:', err);
    res.status(500).json({ error: 'Failed to load assessments.' });
  }
}

async function getAssessmentBySlug(req, res) {
  const assessment = ASSESSMENTS.find((a) => a.slug === req.params.slug);
  if (!assessment) {
    return res.status(404).json({ error: 'Assessment not found.' });
  }

  const sanitizedQuestions = assessment.questions.map(({ correctAnswer, explanation, ...rest }) => rest);
  const totalMarks = assessment.questions.reduce((s, q) => s + q.marks, 0);

  res.json({
    assessment: {
      ...assessment,
      totalMarks,
      questions: sanitizedQuestions,
    },
  });
}

async function submitAssessment(req, res) {
  try {
    const assessment = ASSESSMENTS.find((a) => a.slug === req.params.slug);
    if (!assessment) {
      return res.status(404).json({ error: 'Assessment not found.' });
    }

    const { answers = {} } = req.body;
    let score = 0;
    let totalMarks = 0;
    const topicStats = {};
    const breakdown = [];

    for (const q of assessment.questions) {
      totalMarks += q.marks;
      if (!topicStats[q.topicTag]) {
        topicStats[q.topicTag] = { earned: 0, possible: 0 };
      }
      topicStats[q.topicTag].possible += q.marks;

      const userAnswer = answers[q.id];
      let isCorrect = false;
      let codingResult = null;

      if (q.type === 'coding') {
        codingResult = evaluateCodingQuestion(q, userAnswer);
        isCorrect = codingResult.passed;
      } else {
        isCorrect = String(userAnswer || '').trim() === String(q.correctAnswer).trim();
      }

      if (isCorrect) {
        score += q.marks;
        topicStats[q.topicTag].earned += q.marks;
      }

      breakdown.push({
        id: q.id,
        type: q.type,
        topicTag: q.topicTag,
        prompt: q.prompt,
        userAnswer: userAnswer || 'Not answered',
        correctAnswer: q.correctAnswer,
        isCorrect,
        marksEarned: isCorrect ? q.marks : 0,
        maxMarks: q.marks,
        explanation: q.explanation,
        codingResult,
      });
    }

    const percentage = Math.round((score / Math.max(totalMarks, 1)) * 100);
    const weakTopics = Object.entries(topicStats)
      .filter(([, st]) => (st.earned / Math.max(st.possible, 1)) < 0.7)
      .map(([topic]) => topic);

    const savedAttempt = await studentModel.saveAssessmentAttempt(req.user.id, {
      assessment_slug: assessment.slug,
      assessment_title: assessment.title,
      score,
      total_marks: totalMarks,
      percentage,
      weak_topics: weakTopics,
      question_count: assessment.questions.length,
      answers,
    });

    res.json({
      result: {
        attemptId: savedAttempt.id,
        assessmentTitle: assessment.title,
        score,
        totalMarks,
        percentage,
        weakTopics,
        breakdown,
      },
    });
  } catch (err) {
    console.error('submitAssessment error:', err);
    res.status(500).json({ error: 'Failed to grade assessment.' });
  }
}

async function getAptitude(req, res) {
  res.json({ questions: APTITUDE_QUESTIONS });
}

async function getResources(req, res) {
  res.json({
    projects: PROJECT_RECOMMENDATIONS,
    ...INTERNSHIP_AND_CERTIFICATIONS,
    interviewPrep: INTERVIEW_PREP_DATA,
  });
}

module.exports = {
  getAssessments,
  getAssessmentBySlug,
  submitAssessment,
  getAptitude,
  getResources,
};

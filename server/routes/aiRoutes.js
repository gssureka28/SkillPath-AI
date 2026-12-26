const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.post('/careers', authenticateToken, aiController.getCareerRecommendations);
router.post('/skill-gap', authenticateToken, aiController.getSkillGap);
router.get('/roadmap', authenticateToken, aiController.getRoadmap);
router.put('/roadmap', authenticateToken, aiController.updateRoadmap);
router.post('/mentor', authenticateToken, aiController.mentorChat);
router.get('/resume', authenticateToken, aiController.getResume);
router.put('/resume', authenticateToken, aiController.saveResume);

module.exports = router;

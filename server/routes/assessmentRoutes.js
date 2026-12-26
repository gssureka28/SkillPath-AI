const express = require('express');
const router = express.Router();
const assessmentController = require('../controllers/assessmentController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.get('/', authenticateToken, assessmentController.getAssessments);
router.get('/aptitude', authenticateToken, assessmentController.getAptitude);
router.get('/resources', authenticateToken, assessmentController.getResources);
router.get('/:slug', authenticateToken, assessmentController.getAssessmentBySlug);
router.post('/:slug/submit', authenticateToken, assessmentController.submitAssessment);

module.exports = router;

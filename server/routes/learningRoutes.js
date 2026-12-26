const express = require('express');
const router = express.Router();
const learningController = require('../controllers/learningController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.get('/courses', authenticateToken, learningController.getCourses);
router.get('/courses/:slug', authenticateToken, learningController.getCourseBySlug);
router.post('/progress', authenticateToken, learningController.toggleTopicProgress);
router.get('/dashboard', authenticateToken, learningController.getDashboard);

module.exports = router;

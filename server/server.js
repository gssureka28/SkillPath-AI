require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDatabase, isDemoMode } = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const learningRoutes = require('./routes/learningRoutes');
const assessmentRoutes = require('./routes/assessmentRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'SkillPath AI Backend',
    databaseMode: isDemoMode() ? 'demo-store' : 'mysql',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/learning', learningRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/ai', aiRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`[Server] SkillPath AI API running on http://localhost:${PORT}`);
  });
});

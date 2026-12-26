import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ClipboardCheck, Flame, Target, ArrowRight, AlertTriangle } from 'lucide-react';
import { learningApi } from '../services/api';
import StatCard from '../components/StatCard';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    learningApi
      .getDashboard()
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <div className="alert-error">{error}</div>;
  if (!data) return <div style={{ color: 'var(--text-secondary)' }}>Loading your dashboard...</div>;

  const { student, stats, courseProgress, recentAttempts, weakTopics } = data;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {student?.full_name?.split(' ')[0]}</h1>
          <p className="page-subtitle">
            {student?.degree} • Aiming for <strong>{student?.target_role}</strong>
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/learn" className="btn btn-primary btn-sm">
            Continue Learning <ArrowRight size={15} />
          </Link>
          <Link to="/mentor" className="btn btn-soft btn-sm">
            Ask AI Mentor
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard
          icon={Target}
          label="Overall Progress"
          value={`${stats.overallProgress}%`}
          hint={`${stats.completedLessons} of ${stats.totalLessons} topics`}
        />
        <StatCard
          icon={ClipboardCheck}
          label="Average Score"
          value={`${stats.averageScore}%`}
          hint={`${stats.assessmentsTaken} assessments taken`}
        />
        <StatCard
          icon={Flame}
          label="Learning Streak"
          value={`${stats.streakDays} Days`}
          hint={`${stats.weeklyHours} hrs this week`}
        />
        <StatCard
          icon={BookOpen}
          label="Active Skills"
          value={student?.skills?.length || 0}
          hint="Synced with Skill Gap AI"
        />
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Course Progress */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Programming Track Progress</h2>
            <Link to="/learn" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>
              View All
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {courseProgress.map((c) => (
              <Link key={c.slug} to={`/learn/${c.slug}`} style={{ display: 'block' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: 5 }}>
                  <span style={{ fontWeight: 600 }}>{c.title}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {c.completed}/{c.total} ({c.percentage}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${c.percentage}%` }} />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Column: Weak Topics + Recent Assessments */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ borderColor: weakTopics.length ? '#fde68a' : 'var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <AlertTriangle size={18} color="var(--warning)" />
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Weak-Topic Focus Areas</h2>
            </div>
            {weakTopics.length ? (
              <>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
                  Based on your recent assessments, revising these topics will boost your readiness:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  {weakTopics.map((topic) => (
                    <span key={topic} className="badge badge-warning">
                      {topic}
                    </span>
                  ))}
                </div>
                <Link to="/roadmap" className="btn btn-soft btn-sm">
                  View Remediation in Roadmap
                </Link>
              </>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Great work! No weak topics flagged yet. Take an assessment to benchmark your skills.
              </p>
            )}
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Recent Assessments</h2>
              <Link to="/assessments" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>
                Take Quiz
              </Link>
            </div>
            {recentAttempts.length ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {recentAttempts.map((a) => (
                  <div
                    key={a.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 12px',
                      borderRadius: 8,
                      background: 'var(--bg-subtle)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{a.assessment_title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Score: {a.score}/{a.total_marks}
                      </div>
                    </div>
                    <span className={`badge ${a.percentage >= 75 ? 'badge-green' : 'badge-warning'}`}>
                      {a.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>No assessments completed yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

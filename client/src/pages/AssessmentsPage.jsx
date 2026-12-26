import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, Clock, ArrowRight, History } from 'lucide-react';
import { assessmentApi } from '../services/api';

export default function AssessmentsPage() {
  const [assessments, setAssessments] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    assessmentApi
      .list()
      .then((res) => {
        setAssessments(res.assessments || []);
        setHistory(res.history || []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ color: 'var(--text-secondary)' }}>Loading assessments...</div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Skill Assessments</h1>
          <p className="page-subtitle">
            Test your skills across MCQs, output prediction, debugging, and live coding challenges with weak-topic analysis.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 28 }}>
        {assessments.map((a) => (
          <div key={a.slug} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-green">{a.difficulty}</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Clock size={14} /> {a.durationMinutes} mins • {a.totalMarks} marks
              </span>
            </div>

            <div>
              <h2 style={{ fontSize: '1.12rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                <ClipboardCheck size={18} color="var(--primary)" />
                {a.title}
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 6 }}>{a.description}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 6 }}>
              {a.latestAttempt ? (
                <span className="badge badge-neutral">Last Score: {a.latestAttempt.percentage}%</span>
              ) : (
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{a.questionCount} questions</span>
              )}
              <Link to={`/assessments/${a.slug}`} className="btn btn-primary btn-sm">
                {a.latestAttempt ? 'Retake Assessment' : 'Start Assessment'} <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* History */}
      <div className="card">
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <History size={18} color="var(--primary)" /> Assessment Attempt History
        </h2>
        {history.length ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '10px 8px' }}>Assessment</th>
                  <th style={{ padding: '10px 8px' }}>Marks</th>
                  <th style={{ padding: '10px 8px' }}>Percentage</th>
                  <th style={{ padding: '10px 8px' }}>Weak Topics</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '10px 8px', fontWeight: 600 }}>{h.assessment_title}</td>
                    <td style={{ padding: '10px 8px' }}>
                      {h.score} / {h.total_marks}
                    </td>
                    <td style={{ padding: '10px 8px' }}>
                      <span className={`badge ${h.percentage >= 75 ? 'badge-green' : 'badge-warning'}`}>
                        {h.percentage}%
                      </span>
                    </td>
                    <td style={{ padding: '10px 8px' }}>
                      {(h.weak_topics || []).length ? h.weak_topics.join(', ') : 'None'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No attempts yet. Start your first assessment above.</p>
        )}
      </div>
    </div>
  );
}

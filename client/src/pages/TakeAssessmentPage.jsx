import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, AlertTriangle, Send } from 'lucide-react';
import { assessmentApi } from '../services/api';

const TYPE_LABELS = {
  mcq: 'Multiple Choice',
  output: 'Output Prediction',
  debugging: 'Debugging',
  coding: 'Coding Challenge',
};

export default function TakeAssessmentPage() {
  const { slug } = useParams();
  const [assessment, setAssessment] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    assessmentApi
      .getOne(slug)
      .then((res) => {
        setAssessment(res.assessment);
        const initial = {};
        res.assessment.questions.forEach((q) => {
          if (q.type === 'coding' && q.starterCode) {
            initial[q.id] = q.starterCode;
          }
        });
        setAnswers(initial);
      })
      .catch((err) => setError(err.message));
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await assessmentApi.submit(slug, answers);
      setResult(res.result);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (error) return <div className="alert-error">{error}</div>;
  if (!assessment) return <div style={{ color: 'var(--text-secondary)' }}>Loading assessment...</div>;

  if (result) {
    return (
      <div className="fade-in">
        <Link to="/assessments" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--primary)', fontWeight: 600, marginBottom: 14 }}>
          <ArrowLeft size={15} /> Back to Assessments
        </Link>

        <div className="card" style={{ marginBottom: 22, background: 'var(--bg-green-tint)', borderColor: 'var(--primary-border)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
            <div>
              <span className="badge badge-green">Assessment Graded</span>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: 8 }}>{result.assessmentTitle}</h1>
              <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
                You scored <strong>{result.score} / {result.totalMarks}</strong> marks ({result.percentage}%).
              </p>
            </div>
            <div style={{ fontSize: '2.3rem', fontWeight: 800, color: 'var(--primary)' }}>{result.percentage}%</div>
          </div>

          {result.weakTopics.length > 0 && (
            <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: 'var(--bg-surface)', border: '1px solid #fde68a' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: 'var(--warning)', marginBottom: 6 }}>
                <AlertTriangle size={16} /> Weak-Topic Analysis
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
                Topics scoring below 70% that need revision:
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {result.weakTopics.map((w) => (
                  <span key={w} className="badge badge-warning">{w}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {result.breakdown.map((item, idx) => (
            <div key={item.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span className="badge badge-neutral">Q{idx + 1} • {item.topicTag}</span>
                {item.isCorrect ? (
                  <span className="badge badge-green"><CheckCircle2 size={14} /> Correct (+{item.marksEarned})</span>
                ) : (
                  <span className="badge badge-danger"><XCircle size={14} /> Incorrect (0/{item.maxMarks})</span>
                )}
              </div>
              <p style={{ fontWeight: 600, marginBottom: 8 }}>{item.prompt}</p>
              {item.codingResult ? (
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 6 }}>
                  Test cases passed: <strong>{item.codingResult.passedCount}/{item.codingResult.totalCases}</strong>
                  {item.codingResult.error ? ` (${item.codingResult.error})` : ''}
                </p>
              ) : (
                <div style={{ fontSize: '0.88rem', marginBottom: 6 }}>
                  <div>Your answer: <strong>{item.userAnswer}</strong></div>
                  {!item.isCorrect && <div style={{ color: 'var(--primary-hover)' }}>Correct answer: <strong>{item.correctAnswer}</strong></div>}
                </div>
              )}
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', background: 'var(--bg-subtle)', padding: 10, borderRadius: 8 }}>
                <strong>Explanation:</strong> {item.explanation}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link to="/assessments" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--primary)', fontWeight: 600, marginBottom: 12 }}>
        <ArrowLeft size={15} /> Back to Assessments
      </Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">{assessment.title}</h1>
          <p className="page-subtitle">
            {assessment.questions.length} questions • {assessment.totalMarks} total marks • {assessment.durationMinutes} mins
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {assessment.questions.map((q, idx) => (
          <div key={q.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span className="badge badge-green">
                Q{idx + 1} • {TYPE_LABELS[q.type] || q.type}
              </span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {q.marks} Marks • {q.topicTag}
              </span>
            </div>

            <p style={{ fontWeight: 600, fontSize: '0.98rem', marginBottom: 12 }}>{q.prompt}</p>

            {q.codeSnippet && (
              <pre className="code-block" style={{ marginBottom: 14 }}>
                <code>{q.codeSnippet}</code>
              </pre>
            )}

            {q.type === 'coding' ? (
              <div>
                <label className="form-label" style={{ display: 'block', marginBottom: 6 }}>
                  Code Editor (JavaScript-compatible function `{q.fnName}`)
                </label>
                <textarea
                  rows={8}
                  className="form-textarea"
                  style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.86rem' }}
                  value={answers[q.id] || ''}
                  onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  Sample Test: input <code>{JSON.stringify(q.testCases?.[0]?.input)}</code> → expected{' '}
                  <code>{JSON.stringify(q.testCases?.[0]?.expected)}</code>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {(q.options || []).map((opt) => (
                  <label
                    key={opt}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 14px',
                      borderRadius: 8,
                      border: `1px solid ${answers[q.id] === opt ? 'var(--primary)' : 'var(--border)'}`,
                      background: answers[q.id] === opt ? 'var(--bg-green-tint)' : 'var(--bg-surface)',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={opt}
                      checked={answers[q.id] === opt}
                      onChange={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                    />
                    <span style={{ fontSize: '0.92rem' }}>{opt}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}

        <div>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <Send size={16} />
            <span>{submitting ? 'Grading...' : 'Submit Assessment'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

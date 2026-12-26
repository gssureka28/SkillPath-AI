import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle, Copy, Check, HelpCircle, ClipboardCheck } from 'lucide-react';
import { learningApi } from '../services/api';

export default function CourseDetailPage() {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [revealedHints, setRevealedHints] = useState({});
  const [revealedAnswers, setRevealedAnswers] = useState({});
  const [error, setError] = useState('');

  const fetchCourse = async () => {
    try {
      const res = await learningApi.getCourse(slug);
      setCourse(res.course);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    setActiveIndex(0);
    setRevealedHints({});
    setRevealedAnswers({});
    fetchCourse();
  }, [slug]);

  if (error) return <div className="alert-error">{error}</div>;
  if (!course) return <div style={{ color: 'var(--text-secondary)' }}>Loading lesson...</div>;

  const activeTopic = course.topics[activeIndex] || course.topics[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeTopic.codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleToggleComplete = async () => {
    await learningApi.toggleTopic(course.slug, activeTopic.slug, !activeTopic.completed);
    await fetchCourse();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <Link to="/learn" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.86rem', color: 'var(--primary)', fontWeight: 600, marginBottom: 8 }}>
            <ArrowLeft size={15} /> Back to All Tracks
          </Link>
          <h1 className="page-title">{course.title}</h1>
          <p className="page-subtitle">
            {course.completedTopics} of {course.totalTopics} topics completed ({course.progressPercent}%)
          </p>
        </div>
        <Link to="/assessments" className="btn btn-soft btn-sm">
          <ClipboardCheck size={16} /> Topic Assessments
        </Link>
      </div>

      {/* Topic Selector Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
        {course.topics.map((t, idx) => (
          <button
            key={t.slug}
            onClick={() => setActiveIndex(idx)}
            className={`btn btn-sm ${idx === activeIndex ? 'btn-primary' : 'btn-secondary'}`}
          >
            {t.completed ? <CheckCircle2 size={15} /> : <Circle size={15} />}
            <span>{idx + 1}. {t.title}</span>
          </button>
        ))}
      </div>

      {/* Active Topic Content */}
      <div className="card fade-in" key={activeTopic.slug}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{activeTopic.title}</h2>
          <button
            onClick={handleToggleComplete}
            className={`btn btn-sm ${activeTopic.completed ? 'btn-soft' : 'btn-primary'}`}
          >
            <CheckCircle2 size={16} />
            <span>{activeTopic.completed ? 'Completed (Click to Undo)' : 'Mark Topic Complete'}</span>
          </button>
        </div>

        {/* Simple Explanation */}
        <div style={{ marginBottom: 22 }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-hover)', marginBottom: 6 }}>
            Simple Explanation
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.7 }}>
            {activeTopic.explanation}
          </p>
        </div>

        {/* Code Example */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Code Example</h3>
            <button onClick={handleCopy} className="btn btn-secondary btn-sm">
              {copied ? <Check size={14} color="var(--primary)" /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>
          <pre className="code-block">
            <code>{activeTopic.codeExample}</code>
          </pre>
        </div>

        {/* Expected Output */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 8 }}>Expected Output</h3>
          <div className="output-block">{activeTopic.expectedOutput}</div>
        </div>

        {/* Practice Questions */}
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
            <HelpCircle size={17} color="var(--primary)" /> Practice Questions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {(activeTopic.practiceQuestions || []).map((pq, i) => {
              const key = `${activeTopic.slug}-${i}`;
              return (
                <div
                  key={key}
                  style={{
                    padding: 16,
                    borderRadius: 10,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.93rem', marginBottom: 10 }}>
                    Q{i + 1}. {pq.question}
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => setRevealedHints((p) => ({ ...p, [key]: !p[key] }))}
                    >
                      {revealedHints[key] ? 'Hide Hint' : 'Show Hint'}
                    </button>
                    <button
                      className="btn btn-soft btn-sm"
                      onClick={() => setRevealedAnswers((p) => ({ ...p, [key]: !p[key] }))}
                    >
                      {revealedAnswers[key] ? 'Hide Answer' : 'Reveal Answer'}
                    </button>
                  </div>
                  {revealedHints[key] && (
                    <div style={{ marginTop: 10, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      <strong>Hint:</strong> {pq.hint}
                    </div>
                  )}
                  {revealedAnswers[key] && (
                    <div style={{ marginTop: 8, fontSize: '0.88rem', color: 'var(--primary-hover)', fontWeight: 500 }}>
                      <strong>Answer:</strong> {pq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

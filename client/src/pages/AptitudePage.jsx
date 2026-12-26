import { useEffect, useState } from 'react';
import { Brain, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { assessmentApi } from '../services/api';

export default function AptitudePage() {
  const [questions, setQuestions] = useState([]);
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState({});
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    assessmentApi.getAptitude().then((res) => setQuestions(res.questions || []));
  }, []);

  const categories = ['All', ...new Set(questions.map((q) => q.category))];
  const visible = category === 'All' ? questions : questions.filter((q) => q.category === category);

  const correctCount = visible.filter((q) => selected[q.id] === q.correctAnswer).length;

  const handleReset = () => {
    setSelected({});
    setChecked(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Aptitude & Logical Reasoning</h1>
          <p className="page-subtitle">Sharpen quantitative, logical, data interpretation, and verbal reasoning skills for placement tests.</p>
        </div>
        <button onClick={handleReset} className="btn btn-secondary btn-sm">
          <RotateCcw size={15} /> Reset Practice
        </button>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-secondary'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {checked && (
        <div className="card" style={{ marginBottom: 20, background: 'var(--bg-green-tint)', borderColor: 'var(--primary-border)' }}>
          <strong>Practice Score:</strong> {correctCount} / {visible.length} correct (
          {Math.round((correctCount / Math.max(visible.length, 1)) * 100)}%)
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {visible.map((q, idx) => {
          const isCorrect = selected[q.id] === q.correctAnswer;
          return (
            <div key={q.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="badge badge-neutral"><Brain size={13} /> {q.category}</span>
                {checked && (
                  isCorrect ? (
                    <span className="badge badge-green"><CheckCircle2 size={14} /> Correct</span>
                  ) : (
                    <span className="badge badge-danger"><XCircle size={14} /> Review</span>
                  )
                )}
              </div>
              <p style={{ fontWeight: 600, marginBottom: 12 }}>
                {idx + 1}. {q.prompt}
              </p>
              <div className="grid-2" style={{ gap: 10 }}>
                {q.options.map((opt) => (
                  <label
                    key={opt}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '9px 12px',
                      borderRadius: 8,
                      border: `1px solid ${selected[q.id] === opt ? 'var(--primary)' : 'var(--border)'}`,
                      background: selected[q.id] === opt ? 'var(--bg-green-tint)' : 'var(--bg-surface)',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={selected[q.id] === opt}
                      onChange={() => setSelected((p) => ({ ...p, [q.id]: opt }))}
                    />
                    <span style={{ fontSize: '0.9rem' }}>{opt}</span>
                  </label>
                ))}
              </div>
              {checked && (
                <div style={{ marginTop: 12, fontSize: '0.86rem', color: 'var(--text-secondary)', background: 'var(--bg-subtle)', padding: 10, borderRadius: 8 }}>
                  <strong>Answer:</strong> {q.correctAnswer} — {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => setChecked(true)} className="btn btn-primary">
          Check Answers & Explanations
        </button>
      </div>
    </div>
  );
}

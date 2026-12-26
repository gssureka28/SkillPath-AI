import { useEffect, useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { assessmentApi } from '../services/api';

export default function InterviewPrepPage() {
  const [sections, setSections] = useState([]);
  const [openKey, setOpenKey] = useState('0-0');

  useEffect(() => {
    assessmentApi.getResources().then((res) => setSections(res.interviewPrep || []));
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Interview Preparation</h1>
          <p className="page-subtitle">High-yield Core CS (DBMS, OS, OOP) and Behavioral HR questions with structured model answers.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {sections.map((sec, sIdx) => (
          <div key={sec.category} className="card">
            <h2 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Briefcase size={18} color="var(--primary)" /> {sec.category}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {sec.questions.map((item, qIdx) => {
                const key = `${sIdx}-${qIdx}`;
                const isOpen = openKey === key;
                return (
                  <div
                    key={key}
                    style={{
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      onClick={() => setOpenKey(isOpen ? '' : key)}
                      style={{
                        width: '100%',
                        background: isOpen ? 'var(--bg-green-tint)' : 'var(--bg-surface)',
                        border: 'none',
                        padding: '13px 16px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontWeight: 600,
                        fontSize: '0.94rem',
                      }}
                    >
                      <span>{item.q}</span>
                      {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                    </button>
                    {isOpen && (
                      <div style={{ padding: '12px 16px', fontSize: '0.9rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

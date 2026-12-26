import { useEffect, useState } from 'react';
import { BarChart3, Sparkles } from 'lucide-react';
import { aiApi } from '../services/api';
import { useAuth } from '../hooks/useAuth';

export default function SkillGapPage() {
  const { user } = useAuth();
  const [targetRole, setTargetRole] = useState(user?.target_role || 'Full-Stack Developer');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  const runAnalysis = async (roleToAnalyze) => {
    setLoading(true);
    try {
      const res = await aiApi.getSkillGap({
        target_role: roleToAnalyze,
        current_skills: user?.skills || [],
      });
      setAnalysis(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runAnalysis(targetRole);
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Skill Gap Analysis</h1>
          <p className="page-subtitle">Compare your current skill levels against industry benchmarks for your target role.</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 22, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end' }}>
        <div style={{ flex: 1, minWidth: 240 }}>
          <label className="form-label" style={{ display: 'block', marginBottom: 5 }}>Select Target Role</label>
          <select className="form-select" value={targetRole} onChange={(e) => setTargetRole(e.target.value)}>
            <option>Full-Stack Developer</option>
            <option>Software Development Engineer (SDE)</option>
            <option>Data Scientist / AI Engineer</option>
            <option>Database & Data Engineer</option>
          </select>
        </div>
        <button onClick={() => runAnalysis(targetRole)} className="btn btn-primary">
          <Sparkles size={15} /> Analyze Skill Gap
        </button>
      </div>

      {loading || !analysis ? (
        <div style={{ color: 'var(--text-secondary)' }}>Running skill gap analysis...</div>
      ) : (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                <BarChart3 size={18} color="var(--primary)" /> Skill Breakdown
              </h2>
              <span className="badge badge-green">Readiness: {analysis.readiness_score}%</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {analysis.skill_breakdown.map((s) => (
                <div key={s.skill}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: 5 }}>
                    <span style={{ fontWeight: 600 }}>{s.skill}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {s.current_level}% / {s.required_level}% ({s.status})
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${s.current_level}%`,
                        background: s.status === 'Priority Gap' ? 'var(--warning)' : 'var(--primary)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card">
              <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: 10 }}>Priority Missing Skills</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {analysis.missing_skills.length ? (
                  analysis.missing_skills.map((m) => (
                    <span key={m} className="badge badge-warning">{m}</span>
                  ))
                ) : (
                  <span className="badge badge-green">No critical gaps detected!</span>
                )}
              </div>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: 10 }}>AI Action Recommendations</h3>
              <ul style={{ paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {analysis.recommendations.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

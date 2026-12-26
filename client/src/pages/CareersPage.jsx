import { useEffect, useState } from 'react';
import { Compass, Building2, FolderGit2, Sparkles } from 'lucide-react';
import { aiApi } from '../services/api';
import { useAuth } from '../hooks/useAuth';

export default function CareersPage() {
  const { user } = useAuth();
  const [careers, setCareers] = useState([]);
  const [interests, setInterests] = useState('');
  const [loading, setLoading] = useState(true);

  const loadCareers = async (customInterests = []) => {
    setLoading(true);
    try {
      const res = await aiApi.getCareers({
        skills: user?.skills || [],
        interests: customInterests,
      });
      setCareers(res.recommendations || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCareers([user?.target_role || '']);
  }, [user]);

  const handleAnalyze = (e) => {
    e.preventDefault();
    const list = interests
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    loadCareers(list);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Technology Career Guidance</h1>
          <p className="page-subtitle">
            AI-ranked career paths matched to your current skills, interests, and assessment performance.
          </p>
        </div>
      </div>

      <form onSubmit={handleAnalyze} className="card" style={{ marginBottom: 22, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end' }}>
        <div style={{ flex: 1, minWidth: 240 }}>
          <label className="form-label" style={{ display: 'block', marginBottom: 6 }}>
            Your Interests / Preferred Domains (comma-separated)
          </label>
          <input
            className="form-input"
            placeholder="e.g., Full-Stack, AI, Data, Backend, Cloud"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          <Sparkles size={16} /> Recalculate Career Fit
        </button>
      </form>

      {loading ? (
        <div style={{ color: 'var(--text-secondary)' }}>Analyzing career matches...</div>
      ) : (
        <div className="grid-2">
          {careers.map((c) => (
            <div key={c.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-green">{c.match_score}% Match</span>
                <span className="badge badge-neutral">Demand: {c.demand}</span>
              </div>

              <div>
                <h2 style={{ fontSize: '1.18rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Compass size={18} color="var(--primary)" />
                  {c.title}
                </h2>
                <div style={{ fontSize: '0.85rem', color: 'var(--primary-hover)', fontWeight: 600, marginTop: 4 }}>
                  Typical Compensation: {c.salary_range}
                </div>
                <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)', marginTop: 8 }}>{c.summary}</p>
              </div>

              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>Required Core Skills</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {c.required_skills.map((skill) => {
                    const hasSkill = c.matched_skills.includes(skill);
                    return (
                      <span key={skill} className={`badge ${hasSkill ? 'badge-green' : 'badge-neutral'}`}>
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Building2 size={15} color="var(--primary)" />
                <span>Top Hiring: {(c.top_companies || []).join(', ')}</span>
              </div>

              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', background: 'var(--bg-subtle)', padding: 10, borderRadius: 8, display: 'flex', gap: 8 }}>
                <FolderGit2 size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  <strong>Starter Project:</strong> {c.starter_project}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

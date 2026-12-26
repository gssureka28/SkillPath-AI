import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Map, RefreshCw, CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { aiApi } from '../services/api';

export default function RoadmapPage() {
  const [roadmap, setRoadmap] = useState(null);
  const [role, setRole] = useState('Full-Stack Developer');
  const [level, setLevel] = useState('Beginner');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    aiApi
      .getRoadmap()
      .then((res) => {
        setRoadmap(res);
        setRole(res.target_role || 'Full-Stack Developer');
        setLevel(res.skill_level || 'Beginner');
      })
      .finally(() => setLoading(false));
  }, []);

  const handleRegenerate = async () => {
    setLoading(true);
    try {
      const res = await aiApi.getRoadmap(`?refresh=1&role=${encodeURIComponent(role)}&level=${encodeURIComponent(level)}`);
      setRoadmap(res);
    } finally {
      setLoading(false);
    }
  };

  const toggleMilestone = async (phaseIdx, mIdx) => {
    const updated = {
      ...roadmap,
      phases: roadmap.phases.map((p, pi) =>
        pi !== phaseIdx
          ? p
          : {
              ...p,
              milestones: p.milestones.map((m, mi) => (mi !== mIdx ? m : { ...m, completed: !m.completed })),
            }
      ),
    };
    setRoadmap(updated);
    await aiApi.saveRoadmap(updated);
  };

  if (loading) return <div style={{ color: 'var(--text-secondary)' }}>Generating your personalized roadmap...</div>;
  if (!roadmap) return null;

  const allMilestones = roadmap.phases.flatMap((p) => p.milestones);
  const doneCount = allMilestones.filter((m) => m.completed).length;
  const pct = Math.round((doneCount / Math.max(allMilestones.length, 1)) * 100);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Personalized Learning Roadmap</h1>
          <p className="page-subtitle">
            Structured {roadmap.estimated_duration || '12-week'} plan for <strong>{roadmap.target_role}</strong> ({doneCount}/{allMilestones.length} milestones complete).
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="card" style={{ marginBottom: 22, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'flex-end' }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <label className="form-label" style={{ display: 'block', marginBottom: 5 }}>Target Role</label>
          <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
            <option>Full-Stack Developer</option>
            <option>Software Development Engineer (SDE)</option>
            <option>Data Scientist / AI Engineer</option>
          </select>
        </div>
        <div style={{ width: 180 }}>
          <label className="form-label" style={{ display: 'block', marginBottom: 5 }}>Skill Level</label>
          <select className="form-select" value={level} onChange={(e) => setLevel(e.target.value)}>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>
        <button onClick={handleRegenerate} className="btn btn-primary">
          <RefreshCw size={15} /> Regenerate Roadmap
        </button>
      </div>

      {/* Progress Bar */}
      <div className="card" style={{ marginBottom: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.9rem' }}>
          <strong>Roadmap Completion</strong>
          <strong style={{ color: 'var(--primary)' }}>{pct}%</strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {roadmap.phases.map((phase, pi) => (
          <div key={phase.phase} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <h2 style={{ fontSize: '1.12rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Map size={18} color="var(--primary)" /> {phase.phase}
              </h2>
              <span className="badge badge-green">{phase.weeks}</span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 14 }}>{phase.focus}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {phase.milestones.map((m, mi) => (
                <div
                  key={m.id || mi}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 14px',
                    borderRadius: 8,
                    background: m.completed ? 'var(--bg-green-tint)' : 'var(--bg-subtle)',
                    border: `1px solid ${m.completed ? 'var(--primary-border)' : 'var(--border)'}`,
                  }}
                >
                  <button
                    onClick={() => toggleMilestone(pi, mi)}
                    style={{
                      background: 'none',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      color: m.completed ? 'var(--primary-hover)' : 'var(--text-primary)',
                      textDecoration: m.completed ? 'line-through' : 'none',
                    }}
                  >
                    {m.completed ? <CheckCircle2 size={18} color="var(--primary)" /> : <Circle size={18} color="var(--text-muted)" />}
                    <span>{m.title}</span>
                  </button>

                  {m.link && (
                    <Link to={m.link} className="btn btn-secondary btn-sm">
                      Go <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

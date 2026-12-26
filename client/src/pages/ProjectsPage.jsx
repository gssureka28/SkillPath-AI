import { useEffect, useState } from 'react';
import { FolderGit2, Clock, CheckCircle2 } from 'lucide-react';
import { assessmentApi } from '../services/api';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [difficulty, setDifficulty] = useState('All');

  useEffect(() => {
    assessmentApi.getResources().then((res) => setProjects(res.projects || []));
  }, []);

  const filtered = difficulty === 'All' ? projects : projects.filter((p) => p.difficulty === difficulty);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Project Recommendations</h1>
          <p className="page-subtitle">Build portfolio-ready projects with clear architecture deliverables to stand out in interviews.</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['All', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
          <button
            key={level}
            onClick={() => setDifficulty(level)}
            className={`btn btn-sm ${difficulty === level ? 'btn-primary' : 'btn-secondary'}`}
          >
            {level}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {filtered.map((p) => (
          <div key={p.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-green">{p.track}</span>
              <span className="badge badge-neutral">{p.difficulty}</span>
            </div>

            <div>
              <h2 style={{ fontSize: '1.12rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                <FolderGit2 size={18} color="var(--primary)" /> {p.title}
              </h2>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Clock size={14} /> Estimated Duration: {p.duration}
              </div>
              <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)', marginTop: 8 }}>{p.description}</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {p.skills.map((s) => (
                <span key={s} className="badge badge-neutral">{s}</span>
              ))}
            </div>

            <div style={{ background: 'var(--bg-subtle)', padding: 12, borderRadius: 8 }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>Key Deliverables</div>
              {p.deliverables.map((d) => (
                <div key={d} style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <CheckCircle2 size={14} color="var(--primary)" /> {d}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

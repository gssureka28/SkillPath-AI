import { useEffect, useState } from 'react';
import { Save, Printer, Plus, Trash2 } from 'lucide-react';
import { aiApi } from '../services/api';

export default function ResumeBuilderPage() {
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    aiApi.getResume().then((res) => setResume(res.resume));
  }, []);

  if (!resume) return <div style={{ color: 'var(--text-secondary)' }}>Loading resume builder...</div>;

  const updateField = (field, value) => setResume((p) => ({ ...p, [field]: value }));

  const updateProject = (idx, field, value) => {
    const next = resume.projects.map((proj, i) => (i === idx ? { ...proj, [field]: value } : proj));
    setResume((p) => ({ ...p, projects: next }));
  };

  const addProject = () => {
    setResume((p) => ({
      ...p,
      projects: [...(p.projects || []), { name: 'New Project', tech: 'Python, SQL', description: 'Describe impact and features.' }],
    }));
  };

  const removeProject = (idx) => {
    setResume((p) => ({ ...p, projects: p.projects.filter((_, i) => i !== idx) }));
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      await aiApi.saveResume(resume);
      setMessage('Resume saved to your SkillPath AI profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-header no-print">
        <div>
          <h1 className="page-title">ATS Resume Builder</h1>
          <p className="page-subtitle">Edit your details on the left and preview or print your recruiter-ready resume on the right.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={handleSave} className="btn btn-soft btn-sm" disabled={saving}>
            <Save size={15} /> {saving ? 'Saving...' : 'Save Resume'}
          </button>
          <button onClick={() => window.print()} className="btn btn-primary btn-sm">
            <Printer size={15} /> Export / Print PDF
          </button>
        </div>
      </div>

      {message && <div className="alert-success no-print">{message}</div>}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Editor Pane */}
        <div className="card no-print">
          <h2 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: 14 }}>Resume Details</h2>

          <div className="grid-2" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={resume.fullName || ''} onChange={(e) => updateField('fullName', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" value={resume.email || ''} onChange={(e) => updateField('email', e.target.value)} />
            </div>
          </div>

          <div className="grid-2" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-input" value={resume.phone || ''} onChange={(e) => updateField('phone', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input className="form-input" value={resume.location || ''} onChange={(e) => updateField('location', e.target.value)} />
            </div>
          </div>

          <div className="grid-2" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">LinkedIn</label>
              <input className="form-input" value={resume.linkedin || ''} onChange={(e) => updateField('linkedin', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">GitHub</label>
              <input className="form-input" value={resume.github || ''} onChange={(e) => updateField('github', e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Professional Summary</label>
            <textarea rows={2} className="form-textarea" value={resume.summary || ''} onChange={(e) => updateField('summary', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Education</label>
            <input className="form-input" value={resume.education || ''} onChange={(e) => updateField('education', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Technical Skills</label>
            <input className="form-input" value={resume.skills || ''} onChange={(e) => updateField('skills', e.target.value)} />
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <label className="form-label">Projects</label>
              <button type="button" onClick={addProject} className="btn btn-secondary btn-sm">
                <Plus size={14} /> Add Project
              </button>
            </div>
            {(resume.projects || []).map((proj, idx) => (
              <div key={idx} style={{ padding: 12, background: 'var(--bg-subtle)', borderRadius: 8, marginBottom: 10 }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <input
                    className="form-input"
                    placeholder="Project Name"
                    value={proj.name}
                    onChange={(e) => updateProject(idx, 'name', e.target.value)}
                  />
                  <input
                    className="form-input"
                    placeholder="Tech Stack"
                    value={proj.tech}
                    onChange={(e) => updateProject(idx, 'tech', e.target.value)}
                  />
                  <button type="button" onClick={() => removeProject(idx)} className="btn btn-secondary btn-sm" aria-label="Remove project">
                    <Trash2 size={14} />
                  </button>
                </div>
                <textarea
                  rows={2}
                  className="form-textarea"
                  value={proj.description}
                  onChange={(e) => updateProject(idx, 'description', e.target.value)}
                />
              </div>
            ))}
          </div>

          <div className="form-group">
            <label className="form-label">Experience / Leadership</label>
            <textarea rows={2} className="form-textarea" value={resume.experience || ''} onChange={(e) => updateField('experience', e.target.value)} />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Certifications</label>
            <input className="form-input" value={resume.certifications || ''} onChange={(e) => updateField('certifications', e.target.value)} />
          </div>
        </div>

        {/* Live ATS Preview */}
        <div
          className="card"
          style={{
            background: '#ffffff',
            padding: '28px 30px',
            borderColor: 'var(--border-strong)',
            fontSize: '0.88rem',
            lineHeight: 1.5,
          }}
        >
          <div style={{ borderBottom: '2px solid #0f172a', paddingBottom: 10, marginBottom: 14 }}>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.02em' }}>
              {resume.fullName || 'Your Name'}
            </h2>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              {[resume.email, resume.phone, resume.location, resume.linkedin, resume.github].filter(Boolean).join('  •  ')}
            </div>
          </div>

          {resume.summary && (
            <div style={{ marginBottom: 14 }}>
              <h3 style={{ fontSize: '0.84rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--primary-hover)', marginBottom: 4 }}>
                Summary
              </h3>
              <p>{resume.summary}</p>
            </div>
          )}

          {resume.education && (
            <div style={{ marginBottom: 14 }}>
              <h3 style={{ fontSize: '0.84rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--primary-hover)', marginBottom: 4 }}>
                Education
              </h3>
              <p style={{ fontWeight: 600 }}>{resume.education}</p>
            </div>
          )}

          {resume.skills && (
            <div style={{ marginBottom: 14 }}>
              <h3 style={{ fontSize: '0.84rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--primary-hover)', marginBottom: 4 }}>
                Technical Skills
              </h3>
              <p>{resume.skills}</p>
            </div>
          )}

          {(resume.projects || []).length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <h3 style={{ fontSize: '0.84rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--primary-hover)', marginBottom: 6 }}>
                Projects
              </h3>
              {resume.projects.map((p, idx) => (
                <div key={idx} style={{ marginBottom: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                    <span>{p.name}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{p.tech}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)' }}>{p.description}</p>
                </div>
              ))}
            </div>
          )}

          {resume.experience && (
            <div style={{ marginBottom: 14 }}>
              <h3 style={{ fontSize: '0.84rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--primary-hover)', marginBottom: 4 }}>
                Experience
              </h3>
              <p>{resume.experience}</p>
            </div>
          )}

          {resume.certifications && (
            <div>
              <h3 style={{ fontSize: '0.84rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--primary-hover)', marginBottom: 4 }}>
                Certifications
              </h3>
              <p>{resume.certifications}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

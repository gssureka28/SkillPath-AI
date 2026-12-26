import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function ProfilePage() {
  const { user, updateUserProfile } = useAuth();
  const [form, setForm] = useState({
    full_name: '',
    college: '',
    degree: '',
    graduation_year: 2027,
    target_role: 'Full-Stack Developer',
    skill_level: 'Beginner',
    bio: '',
    skillsText: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        full_name: user.full_name || '',
        college: user.college || '',
        degree: user.degree || '',
        graduation_year: user.graduation_year || 2027,
        target_role: user.target_role || 'Full-Stack Developer',
        skill_level: user.skill_level || 'Beginner',
        bio: user.bio || '',
        skillsText: (user.skills || []).join(', '),
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (form.full_name.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }

    setSaving(true);
    try {
      const skills = form.skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      await updateUserProfile({
        full_name: form.full_name,
        college: form.college,
        degree: form.degree,
        graduation_year: Number(form.graduation_year),
        target_role: form.target_role,
        skill_level: form.skill_level,
        bio: form.bio,
        skills,
      });
      setMessage('Profile updated successfully.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Profile</h1>
          <p className="page-subtitle">Keep your academic details, target career role, and skills up to date.</p>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 760 }}>
        {message && <div className="alert-success">{message}</div>}
        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                className="form-input"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" value={user?.email || ''} disabled />
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">College / University</label>
              <input
                className="form-input"
                value={form.college}
                onChange={(e) => setForm({ ...form, college: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Degree & Branch</label>
              <input
                className="form-input"
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
              />
            </div>
          </div>

          <div className="grid-3">
            <div className="form-group">
              <label className="form-label">Graduation Year</label>
              <input
                type="number"
                className="form-input"
                value={form.graduation_year}
                onChange={(e) => setForm({ ...form, graduation_year: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Target Role</label>
              <select
                className="form-select"
                value={form.target_role}
                onChange={(e) => setForm({ ...form, target_role: e.target.value })}
              >
                <option>Full-Stack Developer</option>
                <option>Software Development Engineer (SDE)</option>
                <option>Data Scientist / AI Engineer</option>
                <option>Database & Data Engineer</option>
                <option>Cloud & DevOps Engineer</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Skill Level</label>
              <select
                className="form-select"
                value={form.skill_level}
                onChange={(e) => setForm({ ...form, skill_level: e.target.value })}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Skills (comma-separated)</label>
            <input
              className="form-input"
              placeholder="C, Python, SQL, React, Data Structures"
              value={form.skillsText}
              onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Bio / Career Summary</label>
            <textarea
              rows={3}
              className="form-textarea"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Save size={16} />
            <span>{saving ? 'Saving...' : 'Save Profile Changes'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

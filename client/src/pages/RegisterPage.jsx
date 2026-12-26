import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TrendingUp, UserPlus } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    college: '',
    graduationYear: '2027',
    targetRole: 'Full-Stack Developer',
    skillLevel: 'Beginner',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 20, background: 'var(--bg-page)' }}>
      <div className="card fade-in" style={{ width: '100%', maxWidth: 500, padding: 30 }}>
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <Link to="/" className="brand-logo" style={{ justifyContent: 'center', marginBottom: 10 }}>
            <span className="brand-icon">
              <TrendingUp size={18} />
            </span>
            <span>SkillPath AI</span>
          </Link>
          <h1 style={{ fontSize: '1.45rem', fontWeight: 800 }}>Create Student Account</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: 4 }}>
            Start your personalized programming & career journey
          </p>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              className="form-input"
              placeholder="e.g., Priya Sharma"
              value={form.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
            />
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="priya@college.edu"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
              />
            </div>
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">College / University</label>
              <input
                className="form-input"
                placeholder="Your institution"
                value={form.college}
                onChange={(e) => handleChange('college', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Graduation Year</label>
              <input
                type="number"
                className="form-input"
                value={form.graduationYear}
                onChange={(e) => handleChange('graduationYear', e.target.value)}
              />
            </div>
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Target Career Role</label>
              <select
                className="form-select"
                value={form.targetRole}
                onChange={(e) => handleChange('targetRole', e.target.value)}
              >
                <option>Full-Stack Developer</option>
                <option>Software Development Engineer (SDE)</option>
                <option>Data Scientist / AI Engineer</option>
                <option>Database & Data Engineer</option>
                <option>Cloud & DevOps Engineer</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Current Level</label>
              <select
                className="form-select"
                value={form.skillLevel}
                onChange={(e) => handleChange('skillLevel', e.target.value)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            <UserPlus size={17} />
            <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 18, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Already registered?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}

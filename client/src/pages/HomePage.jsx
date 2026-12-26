import { Link } from 'react-router-dom';
import {
  TrendingUp,
  ArrowRight,
  Code2,
  ClipboardCheck,
  Compass,
  MessageSquareCode,
  FileText,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const TRACKS = [
  { name: 'C Programming', desc: 'Pointers, memory, arrays & structs' },
  { name: 'C++ Programming', desc: 'OOP, STL vectors, maps & templates' },
  { name: 'Python Programming', desc: 'Functions, comprehensions & OOP' },
  { name: 'Java Programming', desc: 'JVM, polymorphism & Collections' },
  { name: 'DSA', desc: 'Sliding window, stacks, trees & graphs' },
  { name: 'SQL & DBMS', desc: 'JOINs, GROUP BY, 3NF & ACID' },
];

const HIGHLIGHTS = [
  {
    icon: Code2,
    title: 'Structured Programming Tracks',
    desc: 'Clear explanations, runnable examples, expected outputs, and practice questions for 6 core subjects.',
  },
  {
    icon: ClipboardCheck,
    title: 'Smart Assessments & Weak-Topic Analysis',
    desc: 'Practice MCQs, output prediction, debugging, and coding challenges with automatic weak-topic detection.',
  },
  {
    icon: Compass,
    title: 'AI Career & Skill Gap Engine',
    desc: 'Discover best-fit tech careers, measure your skill gaps, and follow a personalized 12-week roadmap.',
  },
  {
    icon: MessageSquareCode,
    title: '24/7 AI Mentor Chatbot',
    desc: 'Ask technical or career questions anytime and receive tailored guidance based on your progress.',
  },
  {
    icon: FileText,
    title: 'ATS Resume Builder',
    desc: 'Build a clean, recruiter-ready technical resume with live preview and instant PDF export.',
  },
  {
    icon: Award,
    title: 'Internships, Certs & Weekly Reports',
    desc: 'Curated free certifications, internship prep, aptitude drills, and weekly progress tracking.',
  },
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>
      {/* Navbar */}
      <header
        style={{
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border)',
          position: 'sticky',
          top: 0,
          zIndex: 30,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '0 24px',
            height: 68,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Link to="/" className="brand-logo">
            <span className="brand-icon">
              <TrendingUp size={18} />
            </span>
            <span>SkillPath AI</span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {user ? (
              <Link to="/dashboard" className="btn btn-primary">
                Go to Dashboard <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-sm">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  Get Started <ArrowRight size={15} />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        style={{
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border)',
          padding: '72px 24px 64px',
        }}
      >
        <div style={{ maxWidth: 1080, margin: '0 auto', textAlign: 'center' }} className="fade-in">
          <span className="badge badge-green" style={{ marginBottom: 18 }}>
            Student Learning & Career Guidance Platform
          </span>
          <h1
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.35rem)',
              fontWeight: 800,
              lineHeight: 1.12,
              maxWidth: 780,
              margin: '0 auto 18px',
            }}
          >
            Learn Skills. <span style={{ color: 'var(--primary)' }}>Build Your Future.</span>
          </h1>
          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              maxWidth: 660,
              margin: '0 auto 30px',
            }}
          >
            Master C, C++, Python, Java, Data Structures, and SQL with guided lessons, coding assessments,
            AI career roadmaps, and placement-ready tools—all in one focused workspace.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14 }}>
            <Link to={user ? '/dashboard' : '/register'} className="btn btn-primary" style={{ padding: '13px 26px', fontSize: '1rem' }}>
              Get Started Free <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn btn-secondary" style={{ padding: '13px 24px', fontSize: '1rem' }}>
              Try Demo Student Account
            </Link>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 24,
              marginTop: 34,
              color: 'var(--text-secondary)',
              fontSize: '0.9rem',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={16} color="var(--primary)" /> 6 Core CS Tracks
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={16} color="var(--primary)" /> Coding & Output Quizzes
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={16} color="var(--primary)" /> AI Mentor & Resume Builder
            </span>
          </div>
        </div>
      </section>

      {/* Tracks Preview */}
      <section style={{ maxWidth: 1160, margin: '0 auto', padding: '56px 24px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Everything You Need to Become Job-Ready</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: 6 }}>
            Structured programming modules paired with real-world career guidance.
          </p>
        </div>

        <div className="grid-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card card-hover">
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  background: 'var(--bg-green-tint)',
                  color: 'var(--primary)',
                  display: 'grid',
                  placeItems: 'center',
                  marginBottom: 14,
                }}
              >
                <Icon size={20} />
              </div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 6 }}>{title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programming Curriculum Strip */}
      <section style={{ maxWidth: 1160, margin: '0 auto', padding: '44px 24px 64px' }}>
        <div className="card" style={{ background: 'var(--bg-green-tint)', borderColor: 'var(--primary-border)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>6 Core Programming & CS Tracks</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Each track includes simple explanations, code examples, expected outputs, and topic assessments.
              </p>
            </div>
            <Link to={user ? '/learn' : '/register'} className="btn btn-primary btn-sm">
              Explore Curriculum <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {TRACKS.map((t) => (
              <div
                key={t.name}
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: '14px 16px',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{t.name}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: 'var(--bg-surface)',
          borderTop: '1px solid var(--border)',
          padding: '24px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.86rem',
        }}
      >
        SkillPath AI — Learn Skills. Build Your Future.
      </footer>
    </div>
  );
}

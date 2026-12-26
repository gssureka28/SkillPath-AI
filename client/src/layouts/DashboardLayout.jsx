import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Code2,
  ClipboardCheck,
  Brain,
  Compass,
  Map,
  MessageSquareCode,
  BarChart3,
  FolderGit2,
  Award,
  Briefcase,
  FileText,
  CalendarRange,
  User,
  LogOut,
  Menu,
  X,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const NAV_GROUPS = [
  {
    label: 'Core Learning',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/learn', label: 'Programming Tracks', icon: Code2 },
      { to: '/assessments', label: 'Assessments', icon: ClipboardCheck },
      { to: '/aptitude', label: 'Aptitude & Reasoning', icon: Brain },
    ],
  },
  {
    label: 'AI & Career Guidance',
    items: [
      { to: '/mentor', label: 'AI Mentor Chat', icon: MessageSquareCode },
      { to: '/careers', label: 'Career Guidance', icon: Compass },
      { to: '/roadmap', label: 'Learning Roadmap', icon: Map },
      { to: '/skill-gap', label: 'Skill Gap Analysis', icon: BarChart3 },
    ],
  },
  {
    label: 'Placement & Portfolio',
    items: [
      { to: '/projects', label: 'Project Ideas', icon: FolderGit2 },
      { to: '/resources', label: 'Internships & Certs', icon: Award },
      { to: '/interview-prep', label: 'Interview Prep', icon: Briefcase },
      { to: '/resume', label: 'Resume Builder', icon: FileText },
      { to: '/weekly-report', label: 'Weekly Report', icon: CalendarRange },
    ],
  },
];

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/dashboard" className="brand-logo" onClick={() => setSidebarOpen(false)}>
            <span className="brand-icon">
              <TrendingUp size={18} />
            </span>
            <span>SkillPath AI</span>
          </Link>
          <button
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="nav-section-label">{group.label}</div>
              {group.items.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={17} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <NavLink
            to="/profile"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <User size={17} />
            <span>{user?.full_name || 'Student Profile'}</span>
          </NavLink>
          <button
            onClick={handleLogout}
            className="btn btn-secondary btn-sm"
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </button>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              Target Role: <strong style={{ color: 'var(--text-primary)' }}>{user?.target_role || 'Software Developer'}</strong>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="badge badge-green">Streak: {user?.streak_days || 1} days</span>
            <Link to="/profile" className="btn btn-soft btn-sm">
              <User size={15} />
              <span>Profile</span>
            </Link>
          </div>
        </header>

        <main className="page-content fade-in">{children}</main>
      </div>
    </div>
  );
}

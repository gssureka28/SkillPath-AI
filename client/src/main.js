import { api, getToken, setToken } from './services/api.js';
import { esc, LOGO_SVG } from './utils/html.js';

const state = {
  user: null,
  sidebarOpen: false,
  mentorMessages: [
    {
      sender: 'mentor',
      text: "Hello! I'm your SkillPath AI Mentor. Ask me about C, C++, Python, Java, DSA, SQL, debugging, or your career & internship preparation.",
    },
  ],
};

const NAV_GROUPS = [
  {
    label: 'Core Learning',
    items: [
      { hash: '#/dashboard', label: 'Dashboard' },
      { hash: '#/learn', label: 'Programming Tracks' },
      { hash: '#/assessments', label: 'Assessments' },
      { hash: '#/aptitude', label: 'Aptitude & Reasoning' },
    ],
  },
  {
    label: 'AI & Career Guidance',
    items: [
      { hash: '#/mentor', label: 'AI Mentor Chat' },
      { hash: '#/careers', label: 'Career Guidance' },
      { hash: '#/roadmap', label: 'Learning Roadmap' },
      { hash: '#/skill-gap', label: 'Skill Gap Analysis' },
    ],
  },
  {
    label: 'Placement & Portfolio',
    items: [
      { hash: '#/projects', label: 'Project Ideas' },
      { hash: '#/resources', label: 'Internships & Certs' },
      { hash: '#/interview-prep', label: 'Interview Prep' },
      { hash: '#/resume', label: 'Resume Builder' },
      { hash: '#/weekly-report', label: 'Weekly Report' },
    ],
  },
];

const root = document.getElementById('root');

function navigate(hash) {
  window.location.hash = hash;
}

function currentRoute() {
  return window.location.hash || '#/';
}

function renderShell(contentHtml) {
  const route = currentRoute();
  return `
    <div class="app-shell">
      <div class="sidebar-backdrop ${state.sidebarOpen ? 'open' : ''}" id="sidebarBackdrop"></div>
      <aside class="sidebar ${state.sidebarOpen ? 'open' : ''}">
        <div class="sidebar-header">
          <a href="#/dashboard" class="brand-logo">
            <span class="brand-icon">${LOGO_SVG}</span>
            <span>SkillPath AI</span>
          </a>
        </div>
        <nav class="sidebar-nav">
          ${NAV_GROUPS.map(
            (g) => `
            <div>
              <div class="nav-section-label">${esc(g.label)}</div>
              ${g.items
                .map(
                  (it) => `
                <a href="${it.hash}" class="nav-link ${route === it.hash || (it.hash !== '#/dashboard' && route.startsWith(it.hash + '/')) ? 'active' : ''}">
                  <span>${esc(it.label)}</span>
                </a>
              `
                )
                .join('')}
            </div>
          `
          ).join('')}
        </nav>
        <div class="sidebar-footer">
          <a href="#/profile" class="nav-link ${route === '#/profile' ? 'active' : ''}">
            <span>${esc(state.user?.full_name || 'Student Profile')}</span>
          </a>
          <button id="logoutBtn" class="btn btn-secondary btn-sm" style="width:100%;justify-content:flex-start;">
            Sign Out
          </button>
        </div>
      </aside>
      <div class="main-area">
        <header class="topbar">
          <div style="display:flex;align-items:center;gap:12px;">
            <button id="mobileMenuBtn" class="mobile-menu-btn" aria-label="Menu">☰</button>
            <span style="font-size:0.88rem;color:var(--text-secondary);font-weight:500;">
              Target Role: <strong style="color:var(--text-primary);">${esc(state.user?.target_role || 'Full-Stack Developer')}</strong>
            </span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="badge badge-green">Streak: ${esc(state.user?.streak_days || 1)} days</span>
            <a href="#/profile" class="btn btn-soft btn-sm">Profile</a>
          </div>
        </header>
        <main class="page-content fade-in" id="pageContent">${contentHtml}</main>
      </div>
    </div>
  `;
}

function wireShellEvents() {
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    setToken(null);
    state.user = null;
    navigate('#/');
  });
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    state.sidebarOpen = !state.sidebarOpen;
    document.querySelector('.sidebar')?.classList.toggle('open', state.sidebarOpen);
    document.getElementById('sidebarBackdrop')?.classList.toggle('open', state.sidebarOpen);
  });
  document.getElementById('sidebarBackdrop')?.addEventListener('click', () => {
    state.sidebarOpen = false;
    document.querySelector('.sidebar')?.classList.remove('open');
    document.getElementById('sidebarBackdrop')?.classList.remove('open');
  });
  document.querySelectorAll('.sidebar a').forEach((a) => {
    a.addEventListener('click', () => {
      state.sidebarOpen = false;
    });
  });
}

function renderHome() {
  const tracks = [
    ['C Programming', 'Pointers, memory, arrays & structs'],
    ['C++ Programming', 'OOP, STL vectors, maps & templates'],
    ['Python Programming', 'Functions, comprehensions & OOP'],
    ['Java Programming', 'JVM, polymorphism & Collections'],
    ['DSA', 'Sliding window, stacks, trees & graphs'],
    ['SQL & DBMS', 'JOINs, GROUP BY, 3NF & ACID'],
  ];
  const highlights = [
    ['Structured Programming Tracks', 'Simple explanations, code examples, expected outputs, and practice questions for 6 core subjects.'],
    ['Smart Assessments & Weak-Topic Analysis', 'MCQs, output prediction, debugging, and live Python coding challenges with automatic weak-topic detection.'],
    ['AI Career & Skill Gap Engine', 'Discover best-fit tech careers, measure skill gaps, and follow a personalized 12-week roadmap.'],
    ['24/7 AI Mentor Chatbot', 'Ask technical or career questions anytime and receive tailored guidance based on your progress.'],
    ['ATS Resume Builder', 'Build a clean, recruiter-ready technical resume with live preview and PDF print export.'],
    ['Internships, Certs & Weekly Reports', 'Curated free certifications, internship prep, aptitude drills, and weekly study analytics.'],
  ];

  root.innerHTML = `
    <div style="min-height:100vh;background:var(--bg-page);">
      <header style="background:var(--bg-surface);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:30;">
        <div style="max-width:1200px;margin:0 auto;padding:0 24px;height:68px;display:flex;align-items:center;justify-content:space-between;">
          <a href="#/" class="brand-logo"><span class="brand-icon">${LOGO_SVG}</span><span>SkillPath AI</span></a>
          <div style="display:flex;gap:10px;align-items:center;">
            ${
              state.user
                ? `<a href="#/dashboard" class="btn btn-primary btn-sm">Go to Dashboard →</a>`
                : `<a href="#/login" class="btn btn-secondary btn-sm">Sign In</a>
                   <a href="#/register" class="btn btn-primary btn-sm">Get Started →</a>`
            }
          </div>
        </div>
      </header>

      <section style="background:var(--bg-surface);border-bottom:1px solid var(--border);padding:70px 24px;">
        <div style="max-width:900px;margin:0 auto;text-align:center;" class="fade-in">
          <span class="badge badge-green" style="margin-bottom:16px;">Student Learning & Career Guidance Platform</span>
          <h1 style="font-size:clamp(2.2rem,5vw,3.3rem);font-weight:800;line-height:1.12;margin-bottom:16px;">
            Learn Skills. <span style="color:var(--primary);">Build Your Future.</span>
          </h1>
          <p style="font-size:1.08rem;color:var(--text-secondary);max-width:650px;margin:0 auto 28px;">
            Master C, C++, Python, Java, Data Structures, and SQL with guided lessons, coding assessments, AI career roadmaps, and placement-ready tools.
          </p>
          <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:14px;">
            <a href="${state.user ? '#/dashboard' : '#/register'}" class="btn btn-primary" style="padding:13px 26px;font-size:1rem;">Get Started Free →</a>
            <a href="#/login" class="btn btn-secondary" style="padding:13px 24px;font-size:1rem;">Try Demo Student Account</a>
          </div>
        </div>
      </section>

      <section style="max-width:1140px;margin:0 auto;padding:52px 24px 20px;">
        <div style="text-align:center;margin-bottom:28px;">
          <h2 style="font-size:1.7rem;font-weight:800;">Everything You Need to Become Job-Ready</h2>
          <p style="color:var(--text-secondary);margin-top:6px;">Structured programming modules paired with real-world career guidance.</p>
        </div>
        <div class="grid-3">
          ${highlights
            .map(
              ([t, d]) => `
            <div class="card card-hover">
              <h3 style="font-size:1.05rem;margin-bottom:8px;color:var(--primary-hover);">${esc(t)}</h3>
              <p style="font-size:0.9rem;color:var(--text-secondary);">${esc(d)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <section style="max-width:1140px;margin:0 auto;padding:36px 24px 64px;">
        <div class="card" style="background:var(--bg-green-tint);border-color:var(--primary-border);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
            <div>
              <h2 style="font-size:1.35rem;font-weight:800;">6 Core Programming & CS Tracks</h2>
              <p style="color:var(--text-secondary);font-size:0.92rem;">Simple explanations, code examples, expected outputs, and topic assessments.</p>
            </div>
            <a href="${state.user ? '#/learn' : '#/register'}" class="btn btn-primary btn-sm">Explore Curriculum →</a>
          </div>
          <div class="grid-3">
            ${tracks
              .map(
                ([n, d]) => `
              <div style="background:#fff;border:1px solid var(--border);border-radius:10px;padding:14px 16px;">
                <div style="font-weight:700;">${esc(n)}</div>
                <div style="font-size:0.84rem;color:var(--text-secondary);margin-top:2px;">${esc(d)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <footer style="background:var(--bg-surface);border-top:1px solid var(--border);padding:22px;text-align:center;color:var(--text-muted);font-size:0.86rem;">
        SkillPath AI — Learn Skills. Build Your Future.
      </footer>
    </div>
  `;
}

function renderLogin() {
  root.innerHTML = `
    <div style="min-height:100vh;display:grid;place-items:center;padding:20px;background:var(--bg-page);">
      <div class="card fade-in" style="width:100%;max-width:420px;padding:30px;">
        <div style="text-align:center;margin-bottom:22px;">
          <a href="#/" class="brand-logo" style="justify-content:center;margin-bottom:12px;">
            <span class="brand-icon">${LOGO_SVG}</span><span>SkillPath AI</span>
          </a>
          <h1 style="font-size:1.45rem;font-weight:800;">Welcome back</h1>
          <p style="color:var(--text-secondary);font-size:0.9rem;">Sign in to continue your learning roadmap</p>
        </div>
        <div id="authError" class="alert-error" style="display:none;"></div>
        <form id="loginForm">
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" id="loginEmail" class="form-input" placeholder="student@college.edu" required />
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" id="loginPass" class="form-input" placeholder="Enter your password" required />
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Sign In</button>
        </form>
        <div style="margin:16px 0;text-align:center;font-size:0.82rem;color:var(--text-muted);">or explore instantly</div>
        <button id="demoLoginBtn" class="btn btn-soft" style="width:100%;">Use Demo Student Account (Arjun Mehta)</button>
        <p style="text-align:center;margin-top:18px;font-size:0.88rem;color:var(--text-secondary);">
          New to SkillPath AI? <a href="#/register" style="color:var(--primary);font-weight:600;">Create an account</a>
        </p>
      </div>
    </div>
  `;

  const doLogin = async (email, password) => {
    const errBox = document.getElementById('authError');
    errBox.style.display = 'none';
    try {
      const res = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      setToken(res.token);
      state.user = res.student;
      navigate('#/dashboard');
    } catch (err) {
      errBox.textContent = err.message;
      errBox.style.display = 'block';
    }
  };

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    doLogin(document.getElementById('loginEmail').value, document.getElementById('loginPass').value);
  });
  document.getElementById('demoLoginBtn').addEventListener('click', () => doLogin('arjun@skillpath.edu', 'Student@123'));
}

function renderRegister() {
  root.innerHTML = `
    <div style="min-height:100vh;display:grid;place-items:center;padding:20px;background:var(--bg-page);">
      <div class="card fade-in" style="width:100%;max-width:480px;padding:30px;">
        <div style="text-align:center;margin-bottom:20px;">
          <a href="#/" class="brand-logo" style="justify-content:center;margin-bottom:10px;">
            <span class="brand-icon">${LOGO_SVG}</span><span>SkillPath AI</span>
          </a>
          <h1 style="font-size:1.45rem;font-weight:800;">Create Student Account</h1>
        </div>
        <div id="regError" class="alert-error" style="display:none;"></div>
        <form id="regForm">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input id="regName" class="form-input" placeholder="e.g., Priya Sharma" required />
          </div>
          <div class="grid-2" style="gap:12px;">
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" id="regEmail" class="form-input" placeholder="priya@college.edu" required />
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" id="regPass" class="form-input" placeholder="Min. 6 chars" required />
            </div>
          </div>
          <div class="grid-2" style="gap:12px;">
            <div class="form-group">
              <label class="form-label">College</label>
              <input id="regCollege" class="form-input" placeholder="Your college" />
            </div>
            <div class="form-group">
              <label class="form-label">Target Role</label>
              <select id="regRole" class="form-select">
                <option>Full-Stack Developer</option>
                <option>Software Development Engineer (SDE)</option>
                <option>Data Scientist / AI Engineer</option>
                <option>Database & Data Engineer</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Create Account</button>
        </form>
        <p style="text-align:center;margin-top:16px;font-size:0.88rem;color:var(--text-secondary);">
          Already registered? <a href="#/login" style="color:var(--primary);font-weight:600;">Sign in here</a>
        </p>
      </div>
    </div>
  `;

  document.getElementById('regForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errBox = document.getElementById('regError');
    errBox.style.display = 'none';
    try {
      const res = await api('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          fullName: document.getElementById('regName').value,
          email: document.getElementById('regEmail').value,
          password: document.getElementById('regPass').value,
          college: document.getElementById('regCollege').value,
          targetRole: document.getElementById('regRole').value,
        }),
      });
      setToken(res.token);
      state.user = res.student;
      navigate('#/dashboard');
    } catch (err) {
      errBox.textContent = err.message;
      errBox.style.display = 'block';
    }
  });
}

async function renderDashboard() {
  root.innerHTML = renderShell('<p>Loading dashboard...</p>');
  wireShellEvents();
  const data = await api('/learning/dashboard');
  const { student, stats, courseProgress, recentAttempts, weakTopics } = data;
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Welcome back, ${esc((student.full_name || '').split(' ')[0])}</h1>
        <p class="page-subtitle">${esc(student.degree)} • Aiming for <strong>${esc(student.target_role)}</strong></p>
      </div>
      <div style="display:flex;gap:10px;">
        <a href="#/learn" class="btn btn-primary btn-sm">Continue Learning →</a>
        <a href="#/mentor" class="btn btn-soft btn-sm">Ask AI Mentor</a>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:24px;">
      <div class="card"><div style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Overall Progress</div><div style="font-size:1.5rem;font-weight:800;">${stats.overallProgress}%</div><div style="font-size:0.78rem;color:var(--text-secondary);">${stats.completedLessons} of ${stats.totalLessons} topics</div></div>
      <div class="card"><div style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Average Score</div><div style="font-size:1.5rem;font-weight:800;">${stats.averageScore}%</div><div style="font-size:0.78rem;color:var(--text-secondary);">${stats.assessmentsTaken} assessments</div></div>
      <div class="card"><div style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Learning Streak</div><div style="font-size:1.5rem;font-weight:800;">${stats.streakDays} Days</div><div style="font-size:0.78rem;color:var(--text-secondary);">${stats.weeklyHours} hrs this week</div></div>
      <div class="card"><div style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Active Skills</div><div style="font-size:1.5rem;font-weight:800;">${(student.skills || []).length}</div><div style="font-size:0.78rem;color:var(--text-secondary);">Synced with Skill Gap AI</div></div>
    </div>

    <div class="grid-2" style="align-items:start;">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <h2 style="font-size:1.1rem;font-weight:700;">Programming Track Progress</h2>
          <a href="#/learn" style="font-size:0.85rem;color:var(--primary);font-weight:600;">View All</a>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${courseProgress
            .map(
              (c) => `
            <a href="#/learn/${esc(c.slug)}">
              <div style="display:flex;justify-content:space-between;font-size:0.88rem;margin-bottom:5px;">
                <strong>${esc(c.title)}</strong>
                <span style="color:var(--text-secondary);">${c.completed}/${c.total} (${c.percentage}%)</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${c.percentage}%;"></div></div>
            </a>
          `
            )
            .join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="card">
          <h2 style="font-size:1.05rem;font-weight:700;margin-bottom:10px;">Weak-Topic Focus Areas</h2>
          ${
            weakTopics.length
              ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">${weakTopics.map((w) => `<span class="badge badge-warning">${esc(w)}</span>`).join('')}</div>
                 <a href="#/roadmap" class="btn btn-soft btn-sm">View Remediation in Roadmap</a>`
              : `<p style="font-size:0.88rem;color:var(--text-secondary);">Great work! No weak topics flagged right now.</p>`
          }
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h2 style="font-size:1.05rem;font-weight:700;">Recent Assessments</h2>
            <a href="#/assessments" style="font-size:0.85rem;color:var(--primary);font-weight:600;">Take Quiz</a>
          </div>
          ${recentAttempts
            .map(
              (a) => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:8px;background:var(--bg-subtle);margin-bottom:8px;">
              <div><div style="font-weight:600;font-size:0.88rem;">${esc(a.assessment_title)}</div><div style="font-size:0.78rem;color:var(--text-muted);">${a.score}/${a.total_marks}</div></div>
              <span class="badge ${a.percentage >= 75 ? 'badge-green' : 'badge-warning'}">${a.percentage}%</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}

async function renderLearn() {
  root.innerHTML = renderShell('<p>Loading programming tracks...</p>');
  wireShellEvents();
  const { courses } = await api('/learning/courses');
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Programming Learning Tracks</h1>
        <p class="page-subtitle">Simple explanations, code examples, expected outputs, and practice questions.</p>
      </div>
    </div>
    <div class="grid-3">
      ${courses
        .map(
          (c) => `
        <div class="card card-hover" style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;">
            <span class="badge badge-green">${esc(c.category)}</span>
            <span class="badge badge-neutral">${esc(c.difficulty)}</span>
          </div>
          <h2 style="font-size:1.12rem;font-weight:700;">${esc(c.title)}</h2>
          <p style="font-size:0.88rem;color:var(--text-secondary);">${esc(c.description)}</p>
          <div style="font-size:0.82rem;color:var(--text-muted);">${c.estimatedHours} hrs • ${c.completedTopics}/${c.totalTopics} topics</div>
          <div class="progress-track"><div class="progress-fill" style="width:${c.progressPercent}%;"></div></div>
          <a href="#/learn/${esc(c.slug)}" class="btn btn-primary btn-sm" style="margin-top:auto;">Open Track →</a>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

async function renderCourseDetail(slug, activeIdx = 0) {
  root.innerHTML = renderShell('<p>Loading lesson...</p>');
  wireShellEvents();
  const { course } = await api(`/learning/courses/${slug}`);
  const topic = course.topics[activeIdx] || course.topics[0];

  document.getElementById('pageContent').innerHTML = `
    <div class="page-header">
      <div>
        <a href="#/learn" style="color:var(--primary);font-weight:600;font-size:0.86rem;">← Back to All Tracks</a>
        <h1 class="page-title" style="margin-top:6px;">${esc(course.title)}</h1>
        <p class="page-subtitle">${course.completedTopics} of ${course.totalTopics} topics completed (${course.progressPercent}%)</p>
      </div>
      <a href="#/assessments" class="btn btn-soft btn-sm">Topic Assessments</a>
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px;">
      ${course.topics
        .map(
          (t, i) => `
        <button class="btn btn-sm ${i === activeIdx ? 'btn-primary' : 'btn-secondary'} topic-tab" data-idx="${i}">
          ${t.completed ? '✓' : '○'} ${i + 1}. ${esc(t.title)}
        </button>
      `
        )
        .join('')}
    </div>

    <div class="card fade-in">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
        <h2 style="font-size:1.25rem;font-weight:800;">${esc(topic.title)}</h2>
        <button id="toggleTopicBtn" class="btn btn-sm ${topic.completed ? 'btn-soft' : 'btn-primary'}">
          ${topic.completed ? 'Completed (Click to Undo)' : 'Mark Topic Complete'}
        </button>
      </div>

      <h3 style="font-size:0.95rem;color:var(--primary-hover);margin-bottom:6px;">Simple Explanation</h3>
      <p style="color:var(--text-secondary);margin-bottom:18px;">${esc(topic.explanation)}</p>

      <h3 style="font-size:0.95rem;margin-bottom:8px;">Code Example</h3>
      <pre class="code-block" style="margin-bottom:18px;"><code>${esc(topic.codeExample)}</code></pre>

      <h3 style="font-size:0.95rem;margin-bottom:8px;">Expected Output</h3>
      <div class="output-block" style="margin-bottom:22px;">${esc(topic.expectedOutput)}</div>

      <h3 style="font-size:1rem;margin-bottom:10px;">Practice Questions</h3>
      ${(topic.practiceQuestions || [])
        .map(
          (pq, idx) => `
        <div style="padding:14px;background:var(--bg-subtle);border:1px solid var(--border);border-radius:10px;margin-bottom:10px;">
          <div style="font-weight:600;margin-bottom:8px;">Q${idx + 1}. ${esc(pq.question)}</div>
          <div style="font-size:0.85rem;color:var(--text-secondary);"><strong>Hint:</strong> ${esc(pq.hint)}</div>
          <details style="margin-top:6px;">
            <summary style="cursor:pointer;color:var(--primary-hover);font-weight:600;font-size:0.86rem;">Reveal Answer</summary>
            <div style="margin-top:6px;font-size:0.88rem;color:var(--text-primary);">${esc(pq.answer)}</div>
          </details>
        </div>
      `
        )
        .join('')}
    </div>
  `;

  document.querySelectorAll('.topic-tab').forEach((btn) => {
    btn.addEventListener('click', () => renderCourseDetail(slug, Number(btn.dataset.idx)));
  });
  document.getElementById('toggleTopicBtn').addEventListener('click', async () => {
    await api('/learning/progress', {
      method: 'POST',
      body: JSON.stringify({ courseSlug: course.slug, topicSlug: topic.slug, completed: !topic.completed }),
    });
    renderCourseDetail(slug, activeIdx);
  });
}

async function renderAssessments() {
  root.innerHTML = renderShell('<p>Loading assessments...</p>');
  wireShellEvents();
  const { assessments, history } = await api('/assessments');
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Skill Assessments</h1>
        <p class="page-subtitle">MCQs, output prediction, debugging, and Python coding challenges with weak-topic analysis.</p>
      </div>
    </div>
    <div class="grid-2" style="margin-bottom:24px;">
      ${assessments
        .map(
          (a) => `
        <div class="card card-hover" style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;">
            <span class="badge badge-green">${esc(a.difficulty)}</span>
            <span style="font-size:0.82rem;color:var(--text-muted);">${a.durationMinutes} mins • ${a.totalMarks} marks</span>
          </div>
          <h2 style="font-size:1.1rem;font-weight:700;">${esc(a.title)}</h2>
          <p style="font-size:0.88rem;color:var(--text-secondary);">${esc(a.description)}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
            ${a.latestAttempt ? `<span class="badge badge-neutral">Last Score: ${a.latestAttempt.percentage}%</span>` : `<span style="font-size:0.82rem;color:var(--text-muted);">${a.questionCount} questions</span>`}
            <a href="#/assessments/${esc(a.slug)}" class="btn btn-primary btn-sm">${a.latestAttempt ? 'Retake' : 'Start'} →</a>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
    <div class="card">
      <h2 style="font-size:1.1rem;font-weight:700;margin-bottom:12px;">Attempt History</h2>
      ${history
        .map(
          (h) => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;border-bottom:1px solid var(--border);font-size:0.9rem;">
          <div><strong>${esc(h.assessment_title)}</strong> <span style="color:var(--text-muted);">(${h.score}/${h.total_marks})</span></div>
          <span class="badge ${h.percentage >= 75 ? 'badge-green' : 'badge-warning'}">${h.percentage}%</span>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

async function renderTakeAssessment(slug) {
  root.innerHTML = renderShell('<p>Loading assessment...</p>');
  wireShellEvents();
  const { assessment } = await api(`/assessments/${slug}`);
  document.getElementById('pageContent').innerHTML = `
    <a href="#/assessments" style="color:var(--primary);font-weight:600;font-size:0.86rem;">← Back to Assessments</a>
    <div class="page-header" style="margin-top:8px;">
      <div>
        <h1 class="page-title">${esc(assessment.title)}</h1>
        <p class="page-subtitle">${assessment.questions.length} questions • ${assessment.totalMarks} marks</p>
      </div>
    </div>
    <form id="quizForm" style="display:flex;flex-direction:column;gap:16px;">
      ${assessment.questions
        .map(
          (q, idx) => `
        <div class="card">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
            <span class="badge badge-green">Q${idx + 1} • ${esc(q.type.toUpperCase())}</span>
            <span style="font-size:0.82rem;color:var(--text-muted);">${q.marks} Marks • ${esc(q.topicTag)}</span>
          </div>
          <p style="font-weight:600;margin-bottom:10px;">${esc(q.prompt)}</p>
          ${q.codeSnippet ? `<pre class="code-block" style="margin-bottom:12px;"><code>${esc(q.codeSnippet)}</code></pre>` : ''}
          ${
            q.type === 'coding'
              ? `<textarea class="form-textarea" rows="7" name="${esc(q.id)}" style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;">${esc(q.starterCode || '')}</textarea>`
              : `<div style="display:flex;flex-direction:column;gap:8px;">
                  ${(q.options || [])
                    .map(
                      (opt) => `
                    <label style="display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border);border-radius:8px;cursor:pointer;">
                      <input type="radio" name="${esc(q.id)}" value="${esc(opt)}" />
                      <span>${esc(opt)}</span>
                    </label>
                  `
                    )
                    .join('')}
                </div>`
          }
        </div>
      `
        )
        .join('')}
      <div><button type="submit" class="btn btn-primary">Submit Assessment</button></div>
    </form>
  `;

  document.getElementById('quizForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const answers = {};
    assessment.questions.forEach((q) => {
      if (q.type === 'coding') {
        answers[q.id] = e.target.elements[q.id].value;
      } else {
        const checked = e.target.querySelector(`input[name="${q.id}"]:checked`);
        answers[q.id] = checked ? checked.value : '';
      }
    });
    const { result } = await api(`/assessments/${slug}/submit`, { method: 'POST', body: JSON.stringify({ answers }) });
    document.getElementById('pageContent').innerHTML = `
      <a href="#/assessments" style="color:var(--primary);font-weight:600;">← Back to Assessments</a>
      <div class="card" style="margin:14px 0 20px;background:var(--bg-green-tint);border-color:var(--primary-border);">
        <h1 style="font-size:1.5rem;font-weight:800;">${esc(result.assessmentTitle)}</h1>
        <p style="margin-top:6px;">Score: <strong>${result.score} / ${result.totalMarks}</strong> (${result.percentage}%)</p>
        ${result.weakTopics.length ? `<div style="margin-top:10px;"><strong>Weak Topics:</strong> ${result.weakTopics.map((w) => `<span class="badge badge-warning">${esc(w)}</span>`).join(' ')}</div>` : ''}
      </div>
      ${result.breakdown
        .map(
          (b, i) => `
        <div class="card" style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
            <span class="badge badge-neutral">Q${i + 1} • ${esc(b.topicTag)}</span>
            <span class="badge ${b.isCorrect ? 'badge-green' : 'badge-danger'}">${b.isCorrect ? `Correct (+${b.marksEarned})` : 'Incorrect'}</span>
          </div>
          <p style="font-weight:600;">${esc(b.prompt)}</p>
          <p style="font-size:0.86rem;color:var(--text-secondary);margin-top:6px;"><strong>Explanation:</strong> ${esc(b.explanation)}</p>
        </div>
      `
        )
        .join('')}
    `;
  });
}

async function renderAptitude() {
  root.innerHTML = renderShell('<p>Loading aptitude practice...</p>');
  wireShellEvents();
  const { questions } = await api('/assessments/aptitude');
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header">
      <div><h1 class="page-title">Aptitude & Logical Reasoning</h1><p class="page-subtitle">Practice quantitative, logical, data interpretation, and verbal questions.</p></div>
    </div>
    <form id="aptForm" style="display:flex;flex-direction:column;gap:14px;">
      ${questions
        .map(
          (q, idx) => `
        <div class="card">
          <span class="badge badge-neutral" style="margin-bottom:8px;">${esc(q.category)}</span>
          <p style="font-weight:600;margin-bottom:10px;">${idx + 1}. ${esc(q.prompt)}</p>
          <div class="grid-2" style="gap:8px;">
            ${q.options
              .map(
                (o) => `
              <label style="display:flex;align-items:center;gap:8px;padding:9px 12px;border:1px solid var(--border);border-radius:8px;cursor:pointer;">
                <input type="radio" name="${esc(q.id)}" value="${esc(o)}" />
                <span>${esc(o)}</span>
              </label>
            `
              )
              .join('')}
          </div>
          <div id="exp-${esc(q.id)}" style="display:none;margin-top:10px;padding:10px;border-radius:8px;background:var(--bg-subtle);font-size:0.86rem;"></div>
        </div>
      `
        )
        .join('')}
      <div><button type="submit" class="btn btn-primary">Check Answers</button></div>
    </form>
    <div id="aptScore" style="margin-top:14px;"></div>
  `;
  document.getElementById('aptForm').addEventListener('submit', (e) => {
    e.preventDefault();
    let correct = 0;
    questions.forEach((q) => {
      const sel = e.target.querySelector(`input[name="${q.id}"]:checked`)?.value || '';
      if (sel === q.correctAnswer) correct++;
      const box = document.getElementById(`exp-${q.id}`);
      box.style.display = 'block';
      box.innerHTML = `<strong style="color:${sel === q.correctAnswer ? 'var(--primary)' : 'var(--danger)'};">${sel === q.correctAnswer ? 'Correct!' : 'Answer: ' + esc(q.correctAnswer)}</strong> — ${esc(q.explanation)}`;
    });
    document.getElementById('aptScore').innerHTML = `<div class="alert-success">Score: ${correct} / ${questions.length} (${Math.round((correct / questions.length) * 100)}%)</div>`;
  });
}

async function renderCareers() {
  root.innerHTML = renderShell('<p>Loading career guidance...</p>');
  wireShellEvents();
  const { recommendations } = await api('/ai/careers', { method: 'POST', body: JSON.stringify({}) });
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header"><div><h1 class="page-title">Technology Career Guidance</h1><p class="page-subtitle">AI-ranked career paths matched to your skills and target role.</p></div></div>
    <div class="grid-2">
      ${recommendations
        .map(
          (c) => `
        <div class="card card-hover" style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;"><span class="badge badge-green">${c.match_score}% Match</span><span class="badge badge-neutral">Demand: ${esc(c.demand)}</span></div>
          <h2 style="font-size:1.15rem;font-weight:800;">${esc(c.title)}</h2>
          <div style="font-size:0.85rem;color:var(--primary-hover);font-weight:600;">${esc(c.salary_range)}</div>
          <p style="font-size:0.88rem;color:var(--text-secondary);">${esc(c.summary)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">${c.required_skills.map((s) => `<span class="badge ${c.matched_skills.includes(s) ? 'badge-green' : 'badge-neutral'}">${esc(s)}</span>`).join('')}</div>
          <div style="font-size:0.84rem;background:var(--bg-subtle);padding:10px;border-radius:8px;"><strong>Starter Project:</strong> ${esc(c.starter_project)}</div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

async function renderRoadmap() {
  root.innerHTML = renderShell('<p>Loading personalized roadmap...</p>');
  wireShellEvents();
  const roadmap = await api('/ai/roadmap');
  const draw = () => {
    const all = roadmap.phases.flatMap((p) => p.milestones);
    const done = all.filter((m) => m.completed).length;
    const pct = Math.round((done / Math.max(all.length, 1)) * 100);
    document.getElementById('pageContent').innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title">Personalized Learning Roadmap</h1><p class="page-subtitle">${esc(roadmap.estimated_duration || '12 Weeks')} plan for <strong>${esc(roadmap.target_role)}</strong> (${done}/${all.length} done)</p></div>
      </div>
      <div class="card" style="margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><strong>Roadmap Completion</strong><strong style="color:var(--primary);">${pct}%</strong></div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
      </div>
      ${roadmap.phases
        .map(
          (p, pi) => `
        <div class="card" style="margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><h2 style="font-size:1.1rem;font-weight:700;">${esc(p.phase)}</h2><span class="badge badge-green">${esc(p.weeks)}</span></div>
          <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:12px;">${esc(p.focus)}</p>
          ${p.milestones
            .map(
              (m, mi) => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:8px;background:${m.completed ? 'var(--bg-green-tint)' : 'var(--bg-subtle)'};margin-bottom:8px;">
              <button class="milestone-btn" data-pi="${pi}" data-mi="${mi}" style="background:none;border:none;cursor:pointer;font-weight:600;text-align:left;color:${m.completed ? 'var(--primary-hover)' : 'var(--text-primary)'};text-decoration:${m.completed ? 'line-through' : 'none'};">
                ${m.completed ? '✓' : '○'} ${esc(m.title)}
              </button>
              ${m.link ? `<a href="#${esc(m.link)}" class="btn btn-secondary btn-sm">Go →</a>` : ''}
            </div>
          `
            )
            .join('')}
        </div>
      `
        )
        .join('')}
    `;
    document.querySelectorAll('.milestone-btn').forEach((b) => {
      b.addEventListener('click', async () => {
        const m = roadmap.phases[b.dataset.pi].milestones[b.dataset.mi];
        m.completed = !m.completed;
        await api('/ai/roadmap', { method: 'PUT', body: JSON.stringify(roadmap) });
        draw();
      });
    });
  };
  draw();
}

function renderMentor() {
  root.innerHTML = renderShell(`
    <div class="page-header"><div><h1 class="page-title">AI Mentor Chatbot</h1><p class="page-subtitle">Instant help for C, C++, Python, Java, DSA, SQL, and career guidance.</p></div></div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
      ${['Explain pointers in C', 'How should I prepare for DSA?', 'SQL INNER JOIN vs LEFT JOIN', 'Review my weak topics']
        .map((q) => `<button class="btn btn-soft btn-sm quick-q">${esc(q)}</button>`)
        .join('')}
    </div>
    <div class="card" style="display:flex;flex-direction:column;height:480px;padding:0;overflow:hidden;">
      <div id="chatLog" style="flex:1;overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:12px;"></div>
      <form id="chatForm" style="border-top:1px solid var(--border);padding:12px;display:flex;gap:10px;">
        <input id="chatInput" class="form-input" placeholder="Ask any coding or career question..." />
        <button type="submit" class="btn btn-primary">Send</button>
      </form>
    </div>
  `);
  wireShellEvents();

  const drawLog = () => {
    const log = document.getElementById('chatLog');
    log.innerHTML = state.mentorMessages
      .map(
        (m) => `
      <div style="align-self:${m.sender === 'student' ? 'flex-end' : 'flex-start'};max-width:78%;padding:11px 14px;border-radius:12px;background:${m.sender === 'student' ? 'var(--primary)' : 'var(--bg-subtle)'};color:${m.sender === 'student' ? '#fff' : 'var(--text-primary)'};white-space:pre-wrap;font-size:0.92rem;">
        ${esc(m.text)}
      </div>
    `
      )
      .join('');
    log.scrollTop = log.scrollHeight;
  };
  drawLog();

  const ask = async (q) => {
    if (!q.trim()) return;
    state.mentorMessages.push({ sender: 'student', text: q.trim() });
    drawLog();
    try {
      const res = await api('/ai/mentor', { method: 'POST', body: JSON.stringify({ question: q.trim() }) });
      state.mentorMessages.push({ sender: 'mentor', text: res.reply });
    } catch (err) {
      state.mentorMessages.push({ sender: 'mentor', text: err.message });
    }
    drawLog();
  };

  document.getElementById('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('chatInput');
    const val = inp.value;
    inp.value = '';
    ask(val);
  });
  document.querySelectorAll('.quick-q').forEach((b) => b.addEventListener('click', () => ask(b.textContent)));
}

async function renderSkillGap() {
  root.innerHTML = renderShell('<p>Analyzing skill gaps...</p>');
  wireShellEvents();
  const res = await api('/ai/skill-gap', { method: 'POST', body: JSON.stringify({ target_role: state.user?.target_role }) });
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header"><div><h1 class="page-title">Skill Gap Analysis</h1><p class="page-subtitle">Readiness for <strong>${esc(res.target_role)}</strong>: <strong>${res.readiness_score}%</strong></p></div></div>
    <div class="grid-2" style="align-items:start;">
      <div class="card">
        <h2 style="font-size:1.08rem;font-weight:700;margin-bottom:14px;">Skill Breakdown</h2>
        ${res.skill_breakdown
          .map(
            (s) => `
          <div style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px;"><strong>${esc(s.skill)}</strong><span>${s.current_level}% / ${s.required_level}% (${esc(s.status)})</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${s.current_level}%;background:${s.status === 'Priority Gap' ? 'var(--warning)' : 'var(--primary)'};"></div></div>
          </div>
        `
          )
          .join('')}
      </div>
      <div class="card">
        <h2 style="font-size:1.08rem;font-weight:700;margin-bottom:10px;">AI Recommendations</h2>
        <ul style="padding-left:18px;color:var(--text-secondary);font-size:0.9rem;">
          ${res.recommendations.map((r) => `<li style="margin-bottom:8px;">${esc(r)}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

async function renderProjects() {
  root.innerHTML = renderShell('<p>Loading projects...</p>');
  wireShellEvents();
  const { projects } = await api('/assessments/resources');
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header"><div><h1 class="page-title">Project Recommendations</h1><p class="page-subtitle">Portfolio-ready projects with clear deliverables.</p></div></div>
    <div class="grid-2">
      ${projects
        .map(
          (p) => `
        <div class="card card-hover">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span class="badge badge-green">${esc(p.track)}</span><span class="badge badge-neutral">${esc(p.difficulty)}</span></div>
          <h2 style="font-size:1.1rem;font-weight:700;">${esc(p.title)}</h2>
          <p style="font-size:0.88rem;color:var(--text-secondary);margin:8px 0;">${esc(p.description)}</p>
          <div style="font-size:0.84rem;background:var(--bg-subtle);padding:10px;border-radius:8px;">
            <strong>Deliverables:</strong> ${p.deliverables.map((d) => esc(d)).join(' • ')}
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

async function renderResources() {
  root.innerHTML = renderShell('<p>Loading internships & certifications...</p>');
  wireShellEvents();
  const { internships, certifications } = await api('/assessments/resources');
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header"><div><h1 class="page-title">Internships & Free Certifications</h1><p class="page-subtitle">Curated opportunities and verified free courses.</p></div></div>
    <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">Internships</h2>
    <div class="grid-3" style="margin-bottom:26px;">
      ${internships
        .map(
          (i) => `
        <div class="card card-hover" style="display:flex;flex-direction:column;gap:8px;">
          <span class="badge badge-green" style="width:fit-content;">${esc(i.type)}</span>
          <h3 style="font-size:1.05rem;">${esc(i.role)}</h3>
          <div style="font-size:0.84rem;color:var(--text-secondary);">${esc(i.stipend)}</div>
          <p style="font-size:0.84rem;color:var(--text-secondary);">${esc(i.tips)}</p>
          <a href="${esc(i.applyUrl)}" target="_blank" rel="noreferrer" class="btn btn-primary btn-sm" style="margin-top:auto;width:fit-content;">Explore →</a>
        </div>
      `
        )
        .join('')}
    </div>
    <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">Free Certifications</h2>
    <div class="grid-2">
      ${certifications
        .map(
          (c) => `
        <div class="card card-hover" style="display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;justify-content:space-between;"><span class="badge badge-green">${esc(c.cost)}</span><span style="font-size:0.82rem;color:var(--text-muted);">${esc(c.provider)}</span></div>
          <h3 style="font-size:1.05rem;">${esc(c.title)}</h3>
          <a href="${esc(c.url)}" target="_blank" rel="noreferrer" class="btn btn-soft btn-sm" style="width:fit-content;">Open Course →</a>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

async function renderInterviewPrep() {
  root.innerHTML = renderShell('<p>Loading interview prep...</p>');
  wireShellEvents();
  const { interviewPrep } = await api('/assessments/resources');
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header"><div><h1 class="page-title">Interview Preparation</h1><p class="page-subtitle">Core CS (DBMS, OS, OOP) and Behavioral HR questions.</p></div></div>
    ${interviewPrep
      .map(
        (sec) => `
      <div class="card" style="margin-bottom:16px;">
        <h2 style="font-size:1.1rem;font-weight:700;margin-bottom:12px;">${esc(sec.category)}</h2>
        ${sec.questions
          .map(
            (q) => `
          <details style="border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:8px;">
            <summary style="cursor:pointer;font-weight:600;">${esc(q.q)}</summary>
            <p style="margin-top:8px;font-size:0.9rem;color:var(--text-secondary);">${esc(q.a)}</p>
          </details>
        `
          )
          .join('')}
      </div>
    `
      )
      .join('')}
  `;
}

async function renderResume() {
  root.innerHTML = renderShell('<p>Loading resume builder...</p>');
  wireShellEvents();
  const { resume } = await api('/ai/resume');
  const draw = () => {
    document.getElementById('pageContent').innerHTML = `
      <div class="page-header no-print">
        <div><h1 class="page-title">ATS Resume Builder</h1><p class="page-subtitle">Edit on the left, live preview on the right, and print to PDF.</p></div>
        <div style="display:flex;gap:10px;">
          <button id="saveResBtn" class="btn btn-soft btn-sm">Save Resume</button>
          <button onclick="window.print()" class="btn btn-primary btn-sm">Print / Save PDF</button>
        </div>
      </div>
      <div id="resMsg" class="alert-success no-print" style="display:none;"></div>
      <div class="grid-2" style="align-items:start;">
        <div class="card no-print">
          <div class="form-group"><label class="form-label">Full Name</label><input class="form-input res-f" data-f="fullName" value="${esc(resume.fullName || '')}" /></div>
          <div class="form-group"><label class="form-label">Email</label><input class="form-input res-f" data-f="email" value="${esc(resume.email || '')}" /></div>
          <div class="form-group"><label class="form-label">Phone & Location</label><input class="form-input res-f" data-f="phone" value="${esc(resume.phone || '')}" /></div>
          <div class="form-group"><label class="form-label">Summary</label><textarea class="form-textarea res-f" data-f="summary" rows="2">${esc(resume.summary || '')}</textarea></div>
          <div class="form-group"><label class="form-label">Education</label><input class="form-input res-f" data-f="education" value="${esc(resume.education || '')}" /></div>
          <div class="form-group"><label class="form-label">Technical Skills</label><input class="form-input res-f" data-f="skills" value="${esc(resume.skills || '')}" /></div>
          <div class="form-group"><label class="form-label">Experience</label><textarea class="form-textarea res-f" data-f="experience" rows="2">${esc(resume.experience || '')}</textarea></div>
          <div class="form-group"><label class="form-label">Certifications</label><input class="form-input res-f" data-f="certifications" value="${esc(resume.certifications || '')}" /></div>
        </div>
        <div class="card" id="resPreview" style="background:#fff;padding:28px;">
          <h2 style="font-size:1.4rem;font-weight:800;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:12px;">${esc(resume.fullName)}</h2>
          <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:12px;">${esc(resume.email)} • ${esc(resume.phone)}</p>
          <h3 style="font-size:0.85rem;color:var(--primary-hover);text-transform:uppercase;">Summary</h3>
          <p style="margin-bottom:12px;font-size:0.9rem;">${esc(resume.summary)}</p>
          <h3 style="font-size:0.85rem;color:var(--primary-hover);text-transform:uppercase;">Education</h3>
          <p style="margin-bottom:12px;font-size:0.9rem;font-weight:600;">${esc(resume.education)}</p>
          <h3 style="font-size:0.85rem;color:var(--primary-hover);text-transform:uppercase;">Skills</h3>
          <p style="margin-bottom:12px;font-size:0.9rem;">${esc(resume.skills)}</p>
          <h3 style="font-size:0.85rem;color:var(--primary-hover);text-transform:uppercase;">Experience</h3>
          <p style="margin-bottom:12px;font-size:0.9rem;">${esc(resume.experience)}</p>
          <h3 style="font-size:0.85rem;color:var(--primary-hover);text-transform:uppercase;">Certifications</h3>
          <p style="font-size:0.9rem;">${esc(resume.certifications)}</p>
        </div>
      </div>
    `;
    document.querySelectorAll('.res-f').forEach((el) => {
      el.addEventListener('input', () => {
        resume[el.dataset.f] = el.value;
        document.getElementById('resPreview').innerHTML = `
          <h2 style="font-size:1.4rem;font-weight:800;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:12px;">${esc(resume.fullName)}</h2>
          <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:12px;">${esc(resume.email)} • ${esc(resume.phone)}</p>
          <h3 style="font-size:0.85rem;color:var(--primary-hover);text-transform:uppercase;">Summary</h3>
          <p style="margin-bottom:12px;font-size:0.9rem;">${esc(resume.summary)}</p>
          <h3 style="font-size:0.85rem;color:var(--primary-hover);text-transform:uppercase;">Education</h3>
          <p style="margin-bottom:12px;font-size:0.9rem;font-weight:600;">${esc(resume.education)}</p>
          <h3 style="font-size:0.85rem;color:var(--primary-hover);text-transform:uppercase;">Skills</h3>
          <p style="margin-bottom:12px;font-size:0.9rem;">${esc(resume.skills)}</p>
          <h3 style="font-size:0.85rem;color:var(--primary-hover);text-transform:uppercase;">Experience</h3>
          <p style="margin-bottom:12px;font-size:0.9rem;">${esc(resume.experience)}</p>
          <h3 style="font-size:0.85rem;color:var(--primary-hover);text-transform:uppercase;">Certifications</h3>
          <p style="font-size:0.9rem;">${esc(resume.certifications)}</p>
        `;
      });
    });
    document.getElementById('saveResBtn').addEventListener('click', async () => {
      await api('/ai/resume', { method: 'PUT', body: JSON.stringify({ resume }) });
      const msg = document.getElementById('resMsg');
      msg.textContent = 'Resume saved successfully.';
      msg.style.display = 'block';
    });
  };
  draw();
}

async function renderWeeklyReport() {
  root.innerHTML = renderShell('<p>Loading weekly report...</p>');
  wireShellEvents();
  const data = await api('/learning/dashboard');
  const maxH = Math.max(1, ...data.weeklyActivity.map((d) => Number(d.study_hours || 0)));
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header no-print">
      <div><h1 class="page-title">Weekly Progress Report</h1><p class="page-subtitle">Summary for <strong>${esc(data.student.full_name)}</strong></p></div>
      <button onclick="window.print()" class="btn btn-primary btn-sm">Print / Save Report</button>
    </div>
    <div class="card">
      <h2 style="font-size:1.08rem;font-weight:700;margin-bottom:16px;">Daily Study Hours</h2>
      <div style="display:flex;align-items:flex-end;justify-content:space-between;height:200px;gap:10px;">
        ${data.weeklyActivity
          .map((d) => {
            const h = Math.max(12, Math.round((Number(d.study_hours || 0) / maxH) * 145));
            return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;"><span style="font-size:0.78rem;">${d.study_hours}h</span><div style="width:100%;max-width:40px;height:${h}px;background:var(--primary);border-radius:8px 8px 4px 4px;"></div><strong>${esc(d.day_label)}</strong></div>`;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderProfile() {
  const u = state.user || {};
  root.innerHTML = renderShell(`
    <div class="page-header"><div><h1 class="page-title">Student Profile</h1><p class="page-subtitle">Update your academic details, target role, and skills.</p></div></div>
    <div class="card" style="max-width:700px;">
      <div id="profMsg" class="alert-success" style="display:none;"></div>
      <form id="profForm">
        <div class="form-group"><label class="form-label">Full Name</label><input id="pName" class="form-input" value="${esc(u.full_name || '')}" /></div>
        <div class="form-group"><label class="form-label">College</label><input id="pCollege" class="form-input" value="${esc(u.college || '')}" /></div>
        <div class="form-group"><label class="form-label">Target Role</label>
          <select id="pRole" class="form-select">
            ${['Full-Stack Developer', 'Software Development Engineer (SDE)', 'Data Scientist / AI Engineer', 'Database & Data Engineer']
              .map((r) => `<option ${u.target_role === r ? 'selected' : ''}>${r}</option>`)
              .join('')}
          </select>
        </div>
        <div class="form-group"><label class="form-label">Skills (comma-separated)</label><input id="pSkills" class="form-input" value="${esc((u.skills || []).join(', '))}" /></div>
        <button type="submit" class="btn btn-primary">Save Profile Changes</button>
      </form>
    </div>
  `);
  wireShellEvents();
  document.getElementById('profForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await api('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify({
        full_name: document.getElementById('pName').value,
        college: document.getElementById('pCollege').value,
        target_role: document.getElementById('pRole').value,
        skills: document
          .getElementById('pSkills')
          .value.split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      }),
    });
    state.user = res.student;
    const msg = document.getElementById('profMsg');
    msg.textContent = 'Profile updated successfully.';
    msg.style.display = 'block';
  });
}

async function router() {
  const hash = currentRoute();
  if (hash === '#/' || hash === '') return renderHome();
  if (hash === '#/login') return renderLogin();
  if (hash === '#/register') return renderRegister();

  if (!state.user) {
    if (getToken()) {
      try {
        const res = await api('/auth/profile');
        state.user = res.student;
      } catch {
        setToken(null);
      }
    }
    if (!state.user) return navigate('#/login');
  }

  if (hash === '#/dashboard') return renderDashboard();
  if (hash === '#/learn') return renderLearn();
  if (hash.startsWith('#/learn/')) return renderCourseDetail(hash.replace('#/learn/', ''));
  if (hash === '#/assessments') return renderAssessments();
  if (hash.startsWith('#/assessments/')) return renderTakeAssessment(hash.replace('#/assessments/', ''));
  if (hash === '#/aptitude') return renderAptitude();
  if (hash === '#/careers') return renderCareers();
  if (hash === '#/roadmap') return renderRoadmap();
  if (hash === '#/mentor') return renderMentor();
  if (hash === '#/skill-gap') return renderSkillGap();
  if (hash === '#/projects') return renderProjects();
  if (hash === '#/resources') return renderResources();
  if (hash === '#/interview-prep') return renderInterviewPrep();
  if (hash === '#/resume') return renderResume();
  if (hash === '#/weekly-report') return renderWeeklyReport();
  if (hash === '#/profile') return renderProfile();
  return renderHome();
}

window.addEventListener('hashchange', router);
router();

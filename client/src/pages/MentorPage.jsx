import { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { aiApi } from '../services/api';

const QUICK_PROMPTS = [
  'Explain pointers in C with an example',
  'How should I prepare for DSA interviews?',
  'Difference between INNER JOIN and LEFT JOIN in SQL',
  'Review my weak topics and suggest next steps',
  'How do I build a strong SDE resume?',
];

export default function MentorPage() {
  const [messages, setMessages] = useState([
    {
      sender: 'mentor',
      text: "Hello! I'm your SkillPath AI Mentor. Ask me about C, C++, Python, Java, DSA, SQL, debugging, or your career & internship preparation.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendQuestion = async (text) => {
    const q = text.trim();
    if (!q || loading) return;

    setMessages((prev) => [...prev, { sender: 'student', text: q }]);
    setInput('');
    setLoading(true);

    try {
      const res = await aiApi.askMentor(q);
      setMessages((prev) => [...prev, { sender: 'mentor', text: res.reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: 'mentor', text: `Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">AI Mentor Chatbot</h1>
          <p className="page-subtitle">Instant answers for programming concepts, debugging, and career planning.</p>
        </div>
      </div>

      {/* Quick Prompts */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        {QUICK_PROMPTS.map((p) => (
          <button key={p} onClick={() => sendQuestion(p)} className="btn btn-soft btn-sm">
            {p}
          </button>
        ))}
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', height: 520, padding: 0, overflow: 'hidden' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
                flexDirection: m.sender === 'student' ? 'row-reverse' : 'row',
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  background: m.sender === 'mentor' ? 'var(--bg-green-soft)' : 'var(--bg-subtle)',
                  color: m.sender === 'mentor' ? 'var(--primary-hover)' : 'var(--text-primary)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                {m.sender === 'mentor' ? <Bot size={18} /> : <User size={18} />}
              </div>
              <div
                style={{
                  maxWidth: '78%',
                  padding: '12px 15px',
                  borderRadius: 12,
                  background: m.sender === 'student' ? 'var(--primary)' : 'var(--bg-subtle)',
                  color: m.sender === 'student' ? '#ffffff' : 'var(--text-primary)',
                  fontSize: '0.92rem',
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.55,
                }}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>AI Mentor is thinking...</div>}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
          style={{
            borderTop: '1px solid var(--border)',
            padding: 14,
            display: 'flex',
            gap: 10,
            background: 'var(--bg-surface)',
          }}
        >
          <input
            className="form-input"
            placeholder="Ask any coding or career question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <Send size={16} />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}

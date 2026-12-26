export default function StatCard({ icon: Icon, label, value, hint, accent = 'green' }) {
  const bg = accent === 'green' ? 'var(--bg-green-tint)' : 'var(--bg-subtle)';
  const color = accent === 'green' ? 'var(--primary)' : 'var(--text-secondary)';

  return (
    <div className="card card-hover" style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
      <div
        style={{
          width: 42,
          height: 42,
          borderRadius: 10,
          background: bg,
          color,
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        {Icon && <Icon size={20} />}
      </div>
      <div>
        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>
        <div style={{ fontSize: '1.45rem', fontWeight: 800, marginTop: 2 }}>{value}</div>
        {hint && <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 2 }}>{hint}</div>}
      </div>
    </div>
  );
}

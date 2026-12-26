import { useEffect, useState } from 'react';
import { Award, Briefcase, ExternalLink } from 'lucide-react';
import { assessmentApi } from '../services/api';

export default function ResourcesPage() {
  const [tab, setTab] = useState('internships');
  const [data, setData] = useState({ internships: [], certifications: [] });

  useEffect(() => {
    assessmentApi.getResources().then((res) =>
      setData({
        internships: res.internships || [],
        certifications: res.certifications || [],
      })
    );
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Internships & Free Certifications</h1>
          <p className="page-subtitle">Curated student internship pathways and verified free technical certifications.</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
        <button
          onClick={() => setTab('internships')}
          className={`btn btn-sm ${tab === 'internships' ? 'btn-primary' : 'btn-secondary'}`}
        >
          <Briefcase size={15} /> Internships ({data.internships.length})
        </button>
        <button
          onClick={() => setTab('certifications')}
          className={`btn btn-sm ${tab === 'certifications' ? 'btn-primary' : 'btn-secondary'}`}
        >
          <Award size={15} /> Free Certifications ({data.certifications.length})
        </button>
      </div>

      {tab === 'internships' ? (
        <div className="grid-2">
          {data.internships.map((item) => (
            <div key={item.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-green">{item.type}</span>
                <span className="badge badge-neutral">{item.stipend}</span>
              </div>
              <h2 style={{ fontSize: '1.12rem', fontWeight: 700 }}>{item.role}</h2>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{item.organization}</div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                <strong>Eligibility:</strong> {item.eligibility}
              </p>
              <div style={{ fontSize: '0.84rem', background: 'var(--bg-green-tint)', padding: 10, borderRadius: 8, color: 'var(--primary-hover)' }}>
                <strong>Application Tip:</strong> {item.tips}
              </div>
              <a
                href={item.applyUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
                style={{ marginTop: 'auto', width: 'fit-content' }}
              >
                Explore Opportunities <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid-2">
          {data.certifications.map((cert) => (
            <div key={cert.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-green">{cert.cost}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>{cert.provider}</span>
              </div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{cert.title}</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {cert.skills.map((s) => (
                  <span key={s} className="badge badge-neutral">{s}</span>
                ))}
              </div>
              <a
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-soft btn-sm"
                style={{ marginTop: 'auto', width: 'fit-content' }}
              >
                Open Official Course <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

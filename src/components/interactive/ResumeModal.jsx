import { useEffect } from 'react';
import { Mail, Printer, X } from 'lucide-react';
import { certifications, education, experiences, profile, projects, skillGroups } from '../../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Paarth Srivastava Resume"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 210,
        background: 'rgba(4, 7, 12, 0.82)',
        backdropFilter: 'blur(8px)',
        display: 'grid',
        placeItems: 'center',
        padding: '1.25rem',
      }}
    >
      <div
        className="resume-print-sheet"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '860px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: '#0E141D',
          border: '1px solid #2B394F',
          borderRadius: '14px',
          padding: '2rem',
          boxShadow: '0 24px 64px rgba(0,0,0,0.7)',
        }}
      >
        {/* Top Action Bar */}
        <div
          className="no-print"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
            paddingBottom: '1rem',
            marginBottom: '1.25rem',
            borderBottom: '1px solid #253041',
          }}
        >
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.74rem', color: '#4FD1FF' }}>
            MASTER RESUME PREVIEW (2026)
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button type="button" onClick={() => window.print()} className="btn-primary" style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}>
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
            <a
              href={`mailto:${profile.email}?subject=Resume%20PDF%20Request`}
              className="btn-secondary"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
            >
              <Mail size={14} />
              <span>Request Copy</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              style={{
                background: '#151D29',
                border: '1px solid #253041',
                color: '#92A1B5',
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Resume Body */}
        <div style={{ display: 'grid', gap: '1.4rem' }}>
          <div style={{ borderBottom: '1px solid #253041', paddingBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '0.25rem' }}>{profile.name}</h2>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: '#4FD1FF', marginBottom: '0.45rem' }}>
              {profile.headline}
            </p>
            <p style={{ fontSize: '0.82rem', color: '#92A1B5' }}>
              {profile.location} · {profile.email} · github.com/PaarthSuwi
            </p>
          </div>

          <div>
            <h3 style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4FD1FF', marginBottom: '0.45rem' }}>
              Professional Profile
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#C5D1E0', lineHeight: 1.65 }}>{profile.summary}</p>
          </div>

          <div>
            <h3 style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4FD1FF', marginBottom: '0.6rem' }}>
              Experience
            </h3>
            <div style={{ display: 'grid', gap: '0.9rem' }}>
              {experiences.map((e) => (
                <div key={e.id} style={{ background: '#090E15', border: '1px solid #1C2736', borderRadius: '8px', padding: '0.9rem 1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.4rem' }}>
                    <strong style={{ fontSize: '0.92rem' }}>
                      {e.role} — <span style={{ color: e.accent }}>{e.company}</span>
                    </strong>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#92A1B5' }}>{e.period}</span>
                  </div>
                  <ul style={{ paddingLeft: '1.1rem', display: 'grid', gap: '0.25rem', fontSize: '0.82rem', color: '#92A1B5' }}>
                    {e.points.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4FD1FF', marginBottom: '0.6rem' }}>
              Technical Skills
            </h3>
            <div style={{ display: 'grid', gap: '0.4rem', fontSize: '0.82rem', color: '#C5D1E0' }}>
              {skillGroups.map((sg) => (
                <div key={sg.category}>
                  <strong style={{ color: '#EBF2FA' }}>{sg.category}:</strong> {sg.skills.join(', ')}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4FD1FF', marginBottom: '0.6rem' }}>
              Selected Projects
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.6rem' }} className="grid-2-resp">
              {projects.slice(0, 8).map((p) => (
                <div key={p.id} style={{ background: '#090E15', border: '1px solid #1C2736', borderRadius: '6px', padding: '0.7rem 0.85rem' }}>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#EBF2FA' }}>{p.title}</div>
                  <div style={{ fontSize: '0.75rem', color: '#92A1B5', marginTop: '0.2rem' }}>{p.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-2-resp">
            <div>
              <h3 style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4FD1FF', marginBottom: '0.5rem' }}>
                Education
              </h3>
              {education.map((ed) => (
                <div key={ed.degree} style={{ marginBottom: '0.55rem' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{ed.degree}</div>
                  <div style={{ fontSize: '0.78rem', color: '#92A1B5' }}>
                    {ed.institution} ({ed.period})
                  </div>
                </div>
              ))}
            </div>
            <div>
              <h3 style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4FD1FF', marginBottom: '0.5rem' }}>
                Certifications
              </h3>
              <ul style={{ paddingLeft: '1rem', fontSize: '0.78rem', color: '#92A1B5', display: 'grid', gap: '0.2rem' }}>
                {certifications.map((c) => (
                  <li key={c.name}>
                    {c.name} — {c.issuer}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

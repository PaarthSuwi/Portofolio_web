import { useEffect } from 'react';
import { ExternalLink, Layers, Target, Wrench, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(4, 7, 12, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'grid',
        placeItems: 'center',
        padding: '1.25rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '680px',
          background: '#0E141D',
          border: '1px solid #2B394F',
          borderRadius: '14px',
          padding: '1.75rem',
          boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
          maxHeight: '88vh',
          overflowY: 'auto',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <span className="tag" style={{ color: project.accent, borderColor: `${project.accent}44` }}>
                {project.category}
              </span>
              <span className="tag">{project.year}</span>
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#EBF2FA' }}>{project.title}</h3>
            {project.subtitle && (
              <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.76rem', color: project.accent, marginTop: '0.2rem' }}>
                {project.subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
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

        <p style={{ color: '#C5D1E0', fontSize: '0.92rem', lineHeight: 1.68, marginBottom: '1.25rem' }}>{project.desc}</p>

        <div style={{ display: 'grid', gap: '0.85rem', marginBottom: '1.35rem' }}>
          <div style={{ background: '#090E15', border: '1px solid #1C2736', borderRadius: '8px', padding: '0.9rem 1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#FF8A3D', marginBottom: '0.35rem' }}>
              <Target size={13} /> PROBLEM
            </div>
            <p style={{ fontSize: '0.85rem', color: '#92A1B5', lineHeight: 1.6 }}>{project.problem}</p>
          </div>

          <div style={{ background: '#090E15', border: '1px solid #1C2736', borderRadius: '8px', padding: '0.9rem 1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#4FD1FF', marginBottom: '0.35rem' }}>
              <Layers size={13} /> SYSTEM ARCHITECTURE
            </div>
            <p style={{ fontSize: '0.85rem', color: '#EBF2FA', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.6 }}>{project.architecture}</p>
          </div>

          <div style={{ background: '#090E15', border: '1px solid #1C2736', borderRadius: '8px', padding: '0.9rem 1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#3FB950', marginBottom: '0.35rem' }}>
              <Wrench size={13} /> OUTCOME &amp; VERIFICATION
            </div>
            <p style={{ fontSize: '0.85rem', color: '#92A1B5', lineHeight: 1.6 }}>{project.outcome}</p>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', borderTop: '1px solid #1C2736', paddingTop: '1rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}
              >
                <span>GitHub Code</span>
                <ExternalLink size={14} />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem', borderColor: 'rgba(255,138,61,0.45)', color: '#FF8A3D' }}
              >
                <span>Watch Demo</span>
                <ExternalLink size={14} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ padding: '0.5rem 0.95rem', fontSize: '0.8rem' }}
              >
                <span>Open Live</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

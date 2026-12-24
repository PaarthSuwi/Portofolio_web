import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Copy, FileText, Search, Sparkles, X } from 'lucide-react';
import { profile, projects } from '../../data/portfolioData';

export default function CommandPalette({ open, onClose, activeLens, setActiveLens, onOpenResume, onSelectProject, onCopyEmail }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else window.dispatchEvent(new CustomEvent('open-command-palette'));
      }
      if (open && e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const actions = useMemo(() => {
    const base = [
      { group: 'Navigate', label: 'Jump to 3D Hero & Telemetry', run: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
      { group: 'Navigate', label: 'Jump to Interactive Systems Lab', run: () => document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' }) },
      { group: 'Navigate', label: 'Jump to Experience Timeline', run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
      { group: 'Navigate', label: 'Jump to Projects Grid', run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { group: 'Actions', label: 'Open Interactive Resume Preview & Print PDF', run: onOpenResume },
      { group: 'Actions', label: `Copy Email (${profile.email})`, run: onCopyEmail },
      ...profile.lenses.map((l) => ({
        group: 'Focus Lens',
        label: `Switch Visitor Lens -> ${l.label}${activeLens === l.id ? ' (Active)' : ''}`,
        run: () => setActiveLens(l.id),
      })),
      ...projects.map((p) => ({
        group: 'Project Case Study',
        label: `${p.title} (${p.year}) — ${p.category}`,
        run: () => onSelectProject(p),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter((a) => `${a.group} ${a.label}`.toLowerCase().includes(q));
  }, [activeLens, onCopyEmail, onOpenResume, onSelectProject, query, setActiveLens]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Command Palette"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 220,
        background: 'rgba(4, 7, 12, 0.78)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        padding: '10vh 1.25rem 1rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '620px',
          background: '#0E141D',
          border: '1px solid #2D3B52',
          borderRadius: '14px',
          overflow: 'hidden',
          boxShadow: '0 24px 64px rgba(0,0,0,0.72)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.9rem 1.1rem', borderBottom: '1px solid #1C2736' }}>
          <Search size={16} color="#4FD1FF" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, switch lens (robotics / ai / growth), open resume..."
            aria-label="Search commands"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              color: '#EBF2FA',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.92rem',
              outline: 'none',
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close palette"
            style={{ background: 'none', border: 'none', color: '#58677B', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ maxHeight: '380px', overflowY: 'auto', padding: '0.5rem' }}>
          {actions.map((item, idx) => (
            <button
              key={`${item.group}-${idx}`}
              type="button"
              onClick={() => {
                item.run();
                onClose();
              }}
              style={{
                width: '100%',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                padding: '0.62rem 0.85rem',
                background: 'transparent',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                color: '#EBF2FA',
                transition: 'background 0.12s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#151D29';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                {item.group === 'Focus Lens' ? (
                  <Sparkles size={13} color="#4FD1FF" />
                ) : item.group === 'Actions' && item.label.includes('Resume') ? (
                  <FileText size={13} color="#3FB950" />
                ) : item.group === 'Actions' ? (
                  <Copy size={13} color="#FF8A3D" />
                ) : (
                  <ArrowRight size={13} color="#58677B" />
                )}
                <span style={{ fontSize: '0.84rem' }}>{item.label}</span>
              </div>
              <span className="tag" style={{ fontSize: '0.62rem' }}>
                {item.group}
              </span>
            </button>
          ))}
          {actions.length === 0 && (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#58677B', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem' }}>
              No matching commands found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

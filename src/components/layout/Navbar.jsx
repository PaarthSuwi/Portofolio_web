import { useEffect, useState } from 'react';
import { Command, FileText, Menu, X } from 'lucide-react';
import { profile } from '../../data/portfolioData';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'lab', label: 'Live Lab' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenPalette, onOpenResume, activeLens }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0);
      const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
      const current = [...sections].reverse().find((s) => s.getBoundingClientRect().top <= 130);
      setActiveSection(current ? current.id : '');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const lensName = profile.lenses.find((l) => l.id === activeLens)?.label || 'All';

  return (
    <header
      className="no-print"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(7, 11, 17, 0.96)' : 'rgba(7, 11, 17, 0.45)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid #253041' : '1px solid rgba(37, 48, 65, 0.35)',
        transition: 'all 0.25s ease',
      }}
    >
      {/* Top Scroll Progress Line */}
      <div
        style={{
          height: '2px',
          width: `${scrollPct}%`,
          background: 'linear-gradient(90deg, #4FD1FF, #3FB950)',
          transition: 'width 0.1s linear',
        }}
      />

      <nav
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '0 2rem',
          height: '62px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem' }}
        >
          <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.15rem', color: '#EBF2FA', letterSpacing: '-0.02em' }}>
            PS<span style={{ color: '#4FD1FF' }}>.</span>
          </span>
          {activeLens !== 'all' && (
            <span className="tag" style={{ fontSize: '0.62rem', color: '#4FD1FF', borderColor: 'rgba(79,209,255,0.35)' }}>
              {lensName}
            </span>
          )}
        </button>

        <ul
          className="nav-desktop"
          style={{ display: 'flex', alignItems: 'center', gap: '0.15rem', listStyle: 'none', margin: 0, padding: 0 }}
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => scrollTo(link.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.84rem',
                  fontWeight: activeSection === link.id ? 600 : 400,
                  color: activeSection === link.id ? '#4FD1FF' : '#92A1B5',
                  padding: '0.4rem 0.65rem',
                  borderRadius: '6px',
                  transition: 'color 0.2s ease',
                }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <button
            type="button"
            onClick={onOpenPalette}
            title="Open Command Palette (Ctrl+K)"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: '#0E141D',
              border: '1px solid #253041',
              color: '#92A1B5',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.7rem',
              padding: '0.38rem 0.65rem',
              borderRadius: '7px',
              cursor: 'pointer',
            }}
          >
            <Command size={12} color="#4FD1FF" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'rgba(63,185,80,0.1)',
              border: '1px solid rgba(63,185,80,0.35)',
              color: '#3FB950',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8rem',
              fontWeight: 500,
              padding: '0.4rem 0.85rem',
              borderRadius: '7px',
              cursor: 'pointer',
            }}
          >
            <FileText size={13} />
            <span>Resume</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="nav-mobile"
          aria-label="Toggle navigation menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.4rem', display: 'none', color: '#EBF2FA' }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div style={{ background: '#0E141D', borderTop: '1px solid #1C2736', padding: '0.75rem 1.5rem 1.25rem' }}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.9rem',
                color: activeSection === link.id ? '#4FD1FF' : '#92A1B5',
                padding: '0.6rem 0',
                borderBottom: '1px solid #18212E',
              }}
            >
              {link.label}
            </button>
          ))}
          <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.9rem' }}>
            <button type="button" onClick={() => { setMenuOpen(false); onOpenResume(); }} className="btn-primary" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}>
              Resume
            </button>
            <button type="button" onClick={() => { setMenuOpen(false); onOpenPalette(); }} className="btn-secondary" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}>
              Command Palette
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 820px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  );
}

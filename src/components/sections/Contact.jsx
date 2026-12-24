import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { profile } from '../../data/portfolioData';

const contacts = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: 'linkedin.com/in/paarth-srivastava-65806623b', href: profile.linkedin },
  { label: 'GitHub', value: 'github.com/PaarthSuwi', href: profile.github },
  {
    label: 'Phone',
    value: 'Email for number',
    href: `mailto:${profile.email}?subject=Contact%20Number%20Request&body=Hi%20Paarth%2C%20could%20you%20share%20your%20contact%20number%3F`,
  },
];

export default function Contact({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" style={{ background: '#070B11', borderTop: '1px solid #18212E' }}>
      <Motion.div
        className="container"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'start' }}>
          <div>
            <div className="section-label">Contact</div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700, color: '#EBF2FA', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: '1.1rem' }}>
              Let&apos;s build something <br />
              <span style={{ color: '#4FD1FF' }}>intelligent together.</span>
            </h2>
            <p style={{ fontSize: '0.94rem', color: '#92A1B5', lineHeight: 1.68, marginBottom: '1.75rem', maxWidth: '430px' }}>
              Interested in remote and Pune opportunities across engineering, applied AI, robotics, software, analytics, and product teams.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button type="button" onClick={handleCopy} className="btn-primary">
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>
              <button type="button" onClick={onOpenResume} className="btn-secondary">
                <FileText size={15} />
                <span>Open Resume</span>
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="hud-panel"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.95rem 1.25rem',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.67rem', color: '#58677B', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                    {c.label}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#EBF2FA', fontWeight: 500 }}>{c.value}</div>
                </div>
                <ArrowUpRight size={16} color="#4FD1FF" />
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: '4rem',
            paddingTop: '1.75rem',
            borderTop: '1px solid #18212E',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.9rem', color: '#EBF2FA', fontWeight: 700 }}>
            {profile.shortName}
            <span style={{ color: '#4FD1FF' }}>.</span>
          </span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#58677B' }}>
            {profile.name} — {profile.location}
          </span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: '#58677B' }}>&copy; 2026</span>
        </div>
      </Motion.div>
    </section>
  );
}

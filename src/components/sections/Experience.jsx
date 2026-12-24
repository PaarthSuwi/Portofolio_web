import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { experiences } from '../../data/portfolioData';

export default function Experience({ activeLens }) {
  const [active, setActive] = useState(0);
  const exp = experiences[active] || experiences[0];

  return (
    <section id="experience" style={{ background: '#070B11', borderTop: '1px solid #18212E' }}>
      <Motion.div
        className="container"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55 }}
      >
        <div className="section-label">Experience</div>
        <h2 className="section-title">Where I have built &amp; led</h2>
        <p className="section-subtitle">
          From plant robotics &amp; AI validation at Bajaj Auto to performance analytics &amp; internal AI tooling at Aristok.
        </p>

        <div
          className="exp-grid hud-panel"
          style={{
            display: 'grid',
            gridTemplateColumns: '260px 1fr',
            overflow: 'hidden',
          }}
        >
          {/* Left selector tabs */}
          <div style={{ background: '#0B1018', borderRight: '1px solid #253041', display: 'flex', flexDirection: 'column' }}>
            {experiences.map((e, i) => {
              const isSelected = active === i;
              const lensMatch = activeLens === 'all' || e.lenses.includes(activeLens);
              return (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setActive(i)}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    background: isSelected ? '#151D29' : 'transparent',
                    border: 'none',
                    borderLeft: isSelected ? `3px solid ${e.accent}` : '3px solid transparent',
                    borderBottom: i < experiences.length - 1 ? '1px solid #18212E' : 'none',
                    padding: '1rem 1.2rem',
                    cursor: 'pointer',
                    opacity: lensMatch ? 1 : 0.48,
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: isSelected ? '#EBF2FA' : '#92A1B5', marginBottom: '0.2rem' }}>
                    {e.company}
                  </div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.67rem', color: isSelected ? e.accent : '#58677B' }}>
                    {e.period}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right detail pane */}
          <div style={{ background: '#0E141D', padding: '1.85rem 2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.6rem' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#EBF2FA', marginBottom: '0.25rem' }}>{exp.role}</h3>
                <span style={{ fontSize: '0.88rem', color: exp.accent, fontWeight: 600 }}>{exp.company}</span>
                <span style={{ color: '#58677B', margin: '0 0.45rem' }}>·</span>
                <span style={{ fontSize: '0.84rem', color: '#92A1B5' }}>{exp.division}</span>
              </div>
              <span className="tag" style={{ color: '#92A1B5' }}>
                {exp.period}
              </span>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: '1.25rem 0', display: 'grid', gap: '0.7rem' }}>
              {exp.points.map((pt, i) => (
                <li key={i} style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                  <span style={{ color: exp.accent, marginTop: '0.32rem', fontSize: '0.62rem', flexShrink: 0 }}>&#9654;</span>
                  <span style={{ fontSize: '0.88rem', color: '#92A1B5', lineHeight: 1.62 }}>{pt}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', borderTop: '1px solid #18212E', paddingTop: '1rem' }}>
              {exp.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Motion.div>
    </section>
  );
}

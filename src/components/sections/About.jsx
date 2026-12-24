import { motion as Motion } from 'framer-motion';
import { expertise, profile, stats } from '../../data/portfolioData';

export default function About({ activeLens }) {
  return (
    <section id="about" style={{ background: '#070B11', borderTop: '1px solid #18212E' }}>
      <div className="container">
        <div className="section-label">About</div>
        <h2 className="section-title">Systems engineer across hardware, AI &amp; product</h2>
        <p className="section-subtitle">{profile.summary}</p>

        {/* Stats */}
        <div
          className="stats-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem',
            marginBottom: '2.75rem',
          }}
        >
          {stats.map((s) => {
            const highlighted = activeLens === 'all' || s.lens.includes(activeLens);
            return (
              <div
                key={s.label}
                className="hud-panel"
                style={{
                  padding: '1.35rem 1.15rem',
                  textAlign: 'center',
                  opacity: highlighted ? 1 : 0.45,
                  borderColor: highlighted && activeLens !== 'all' ? 'rgba(79,209,255,0.45)' : undefined,
                }}
              >
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: '#4FD1FF', marginBottom: '0.25rem' }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#92A1B5' }}>{s.label}</div>
              </div>
            );
          })}
        </div>

        {/* Core Expertise Grid */}
        <div style={{ marginBottom: '1rem' }}>
          <h3
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.75rem',
              color: '#58677B',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            Core Capabilities
          </h3>
          <div
            className="grid-3-resp"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem',
            }}
          >
            {expertise.map((item, idx) => {
              const highlighted = activeLens === 'all' || item.lenses.includes(activeLens);
              return (
                <Motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="hud-panel"
                  style={{
                    padding: '1.3rem',
                    opacity: highlighted ? 1 : 0.42,
                    borderColor: highlighted && activeLens !== 'all' ? `${item.accent}55` : undefined,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: item.accent, display: 'inline-block' }} />
                    <div style={{ fontSize: '0.94rem', fontWeight: 600, color: '#EBF2FA' }}>{item.label}</div>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#92A1B5', lineHeight: 1.58 }}>{item.desc}</p>
                </Motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

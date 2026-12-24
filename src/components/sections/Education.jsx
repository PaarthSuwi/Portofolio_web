import { motion as Motion } from 'framer-motion';
import { Award, CheckCircle2, GraduationCap } from 'lucide-react';
import { achievements, certifications, education } from '../../data/portfolioData';

export default function Education() {
  return (
    <section id="education" style={{ background: '#090E16', borderTop: '1px solid #18212E' }}>
      <Motion.div
        className="container"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55 }}
      >
        <div className="section-label">Education &amp; Credentials</div>
        <h2 className="section-title">Academic Foundation &amp; Recognition</h2>
        <p className="section-subtitle">
          Formal Robotics &amp; Automation engineering degree paired with national motorsport leadership and technical certifications.
        </p>

        <div className="edu-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.5rem' }}>
          {/* Degrees */}
          <div style={{ display: 'grid', gap: '1rem' }}>
            {education.map((ed) => (
              <div key={ed.degree} className="hud-panel" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', gap: '0.5rem' }}>
                  <span className="tag">{ed.period}</span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.68rem',
                      color: '#3FB950',
                    }}
                  >
                    <GraduationCap size={13} />
                    <span>{ed.status}</span>
                  </span>
                </div>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 700, color: '#EBF2FA', marginBottom: '0.25rem' }}>{ed.degree}</h3>
                <div style={{ fontSize: '0.86rem', color: '#4FD1FF', fontWeight: 500, marginBottom: '0.55rem' }}>{ed.institution}</div>
                <p style={{ fontSize: '0.82rem', color: '#92A1B5', lineHeight: 1.58 }}>{ed.detail}</p>
              </div>
            ))}
          </div>

          {/* Competition & Leadership Achievements */}
          <div className="hud-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.74rem', color: '#FF8A3D', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.15rem' }}>
              <Award size={14} />
              <span>Achievements &amp; Leadership</span>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {achievements.map((a) => (
                <div key={a.event} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', borderBottom: '1px solid #18212E', paddingBottom: '0.8rem' }}>
                  <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.96rem', fontWeight: 700, color: a.accent, minWidth: '88px' }}>
                    {a.place}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#EBF2FA' }}>{a.event}</div>
                    <div style={{ fontSize: '0.78rem', color: '#92A1B5' }}>{a.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deduplicated Certifications */}
        <div className="hud-panel" style={{ padding: '1.4rem' }}>
          <h3 style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.74rem', color: '#58677B', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Certifications &amp; Technical Training
          </h3>
          <div className="grid-3-resp" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
            {certifications.map((cert) => (
              <div
                key={cert.name}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.55rem',
                  background: '#070B11',
                  border: '1px solid #1C2736',
                  borderRadius: '8px',
                  padding: '0.7rem 0.85rem',
                }}
              >
                <CheckCircle2 size={15} color="#3FB950" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '0.8rem', color: '#EBF2FA', fontWeight: 500, lineHeight: 1.35 }}>{cert.name}</div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.67rem', color: '#58677B', marginTop: '0.2rem' }}>{cert.issuer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Motion.div>
    </section>
  );
}

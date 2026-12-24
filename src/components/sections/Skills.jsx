import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { skillGroups } from '../../data/portfolioData';

export default function Skills({ activeLens }) {
  const [skillQuery, setSkillQuery] = useState('');
  const q = skillQuery.trim().toLowerCase();

  return (
    <section id="skills" style={{ background: '#070B11', borderTop: '1px solid #18212E' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <div className="section-label">Technical Stack</div>
            <h2 className="section-title">Tools, Frameworks &amp; Hardware</h2>
            <p style={{ color: '#92A1B5', fontSize: '0.96rem', maxWidth: '520px' }}>
              Verified engineering stack from industrial robots &amp; CAD to LLM pipelines and analytics platforms.
            </p>
          </div>

          {/* Interactive Skill Filter */}
          <div style={{ position: 'relative', minWidth: '240px' }}>
            <Search size={14} color="#58677B" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={skillQuery}
              onChange={(e) => setSkillQuery(e.target.value)}
              placeholder="Filter skills (e.g. OpenCV, ROS2, SQL)..."
              aria-label="Filter technical skills"
              style={{
                width: '100%',
                padding: '0.52rem 0.85rem 0.52rem 2.1rem',
                borderRadius: '8px',
                background: '#0E141D',
                border: '1px solid #253041',
                color: '#EBF2FA',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.74rem',
                outline: 'none',
              }}
            />
          </div>
        </div>

        <div
          className="grid-3-resp"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
          }}
        >
          {skillGroups.map((group, idx) => {
            const lensMatch = activeLens === 'all' || group.lenses.includes(activeLens);
            return (
              <Motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: lensMatch ? 1 : 0.44, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="hud-panel"
                style={{
                  padding: '1.4rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: group.color, display: 'inline-block' }} />
                  <h3 style={{ fontSize: '0.92rem', fontWeight: 600, color: '#EBF2FA' }}>{group.category}</h3>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {group.skills.map((skill) => {
                    const hit = q && skill.toLowerCase().includes(q);
                    return (
                      <span
                        key={skill}
                        className="tag"
                        style={{
                          color: hit ? group.color : q ? '#485566' : '#92A1B5',
                          borderColor: hit ? group.color : '#253041',
                          background: hit ? `${group.color}18` : undefined,
                        }}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </Motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

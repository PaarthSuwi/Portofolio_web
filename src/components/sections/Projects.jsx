import { useMemo, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { projects } from '../../data/portfolioData';

const categories = ['All', 'AI & Agents', 'Robotics & CV', 'CAD & Racing', 'Web & Analytics'];

export default function Projects({ activeLens, onSelectProject }) {
  const [filter, setFilter] = useState('All');

  const counts = useMemo(() => {
    const map = { All: projects.length };
    for (const cat of categories.slice(1)) {
      map[cat] = projects.filter((p) => p.category === cat).length;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const catOk = filter === 'All' || p.category === filter;
      const lensOk = activeLens === 'all' || p.lenses.includes(activeLens);
      return catOk && lensOk;
    });
  }, [filter, activeLens]);

  return (
    <section id="projects" style={{ background: '#090E16', borderTop: '1px solid #18212E' }}>
      <div className="container">
        <div className="section-label">Selected Work &amp; Active Labs</div>
        <h2 className="section-title">Projects &amp; Systems Architecture</h2>
        <p className="section-subtitle">
          Click any system below to inspect its problem, architecture pipeline, and verification details.
        </p>

        {/* Category Filter Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '2rem' }}>
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                style={{
                  background: active ? 'rgba(79,209,255,0.12)' : '#0E141D',
                  border: `1px solid ${active ? '#4FD1FF' : '#253041'}`,
                  color: active ? '#4FD1FF' : '#92A1B5',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.72rem',
                  padding: '0.42rem 0.8rem',
                  borderRadius: '7px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {cat} <span style={{ opacity: 0.65 }}>({counts[cat] || 0})</span>
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div
          className="grid-2-resp"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
          }}
        >
          {filtered.map((proj, idx) => (
            <Motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
              className="hud-panel"
              onClick={() => onSelectProject(proj)}
              style={{
                padding: '1.5rem',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.7rem', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <span className="tag">{proj.year}</span>
                    <span className="tag" style={{ color: proj.accent, borderColor: `${proj.accent}44` }}>
                      {proj.category}
                    </span>
                  </div>
                  {proj.liveUrl ? (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.68rem',
                        color: '#3FB950',
                      }}
                    >
                      <span>LIVE</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <ArrowUpRight size={15} color="#58677B" />
                  )}
                </div>

                <h3 style={{ fontSize: '1.08rem', fontWeight: 700, color: '#EBF2FA', marginBottom: '0.25rem' }}>{proj.title}</h3>
                {proj.subtitle && (
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: proj.accent, marginBottom: '0.6rem' }}>
                    {proj.subtitle}
                  </div>
                )}
                <p style={{ fontSize: '0.84rem', color: '#92A1B5', lineHeight: 1.62 }}>{proj.desc}</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', borderTop: '1px solid #18212E', paddingTop: '0.85rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {proj.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="tag" style={{ fontSize: '0.65rem' }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {proj.codeUrl && (
                    <a
                      href={proj.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: '#92A1B5' }}
                    >
                      Code ↗
                    </a>
                  )}
                  {proj.demoUrl && (
                    <a
                      href={proj.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: '#FF8A3D' }}
                    >
                      Demo ↗
                    </a>
                  )}
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: '#4FD1FF' }}>
                    Inspect →
                  </span>
                </div>
              </div>
            </Motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="hud-panel" style={{ textAlign: 'center', padding: '2.5rem', color: '#92A1B5', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem' }}>
            No projects match both that category and active focus lens. Try switching the lens to &ldquo;All Disciplines&rdquo;.
          </div>
        )}
      </div>
    </section>
  );
}

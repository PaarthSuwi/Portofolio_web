import { lazy, Suspense, useEffect, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Cpu, FileText, Sparkles } from 'lucide-react';
import { profile } from '../../data/portfolioData';

const RoboticWorkcell3D = lazy(() => import('../interactive/RoboticWorkcell3D'));

export default function Hero({ activeLens, setActiveLens, onOpenResume }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLineIdx((prev) => (prev + 1) % profile.specializations.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'radial-gradient(circle at 18% 24%, rgba(79,209,255,0.08), transparent 45%), #070B11',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '92px',
        paddingBottom: '4rem',
      }}
    >
      {/* Subtle Telemetry Blueprint Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(rgba(37,48,65,0.34) 1px, transparent 1px), linear-gradient(90deg, rgba(37,48,65,0.34) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      <div className="container" style={{ position: 'relative', width: '100%' }}>
        <div
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.12fr) minmax(0, 0.92fr)',
            gap: '2.5rem',
            alignItems: 'center',
          }}
        >
          {/* Left: Identity + Lens + Actions */}
          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            style={{ minWidth: 0 }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(63,185,80,0.09)',
                border: '1px solid rgba(63,185,80,0.28)',
                borderRadius: '100px',
                padding: '0.32rem 0.85rem',
                marginBottom: '1.5rem',
              }}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: '#3FB950',
                  display: 'inline-block',
                  animation: 'pulse 2s ease-in-out infinite',
                }}
              />
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#3FB950', letterSpacing: '0.04em' }}>
                {profile.availabilityText}
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(2.65rem, 6vw, 4.75rem)',
                lineHeight: 1.03,
                letterSpacing: '-0.03em',
                marginBottom: '0.75rem',
                color: '#EBF2FA',
              }}
            >
              Paarth <span style={{ color: '#92A1B5', fontWeight: 400 }}>Srivastava</span>
            </h1>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem', marginBottom: '1.35rem' }}>
              <span style={{ fontSize: '0.95rem', color: '#92A1B5' }}>Robotics &amp; Automation · Applied AI</span>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.78rem',
                  color: '#4FD1FF',
                  padding: '0.22rem 0.6rem',
                  background: 'rgba(79,209,255,0.08)',
                  border: '1px solid rgba(79,209,255,0.25)',
                  borderRadius: '5px',
                }}
              >
                {profile.specializations[lineIdx]}
              </span>
            </div>

            <p style={{ fontSize: '0.98rem', color: '#92A1B5', lineHeight: 1.68, maxWidth: '560px', marginBottom: '1.5rem' }}>
              Building intelligent engineering, robotics, and analytics systems from prototype to production. Currently Performance Marketing &amp; Business Analyst at{' '}
              <strong style={{ color: '#EBF2FA' }}>Aristok</strong>; previously M&amp;AT Graduate Trainee Engineer at{' '}
              <strong style={{ color: '#EBF2FA' }}>Bajaj Auto Ltd.</strong> and Formula Student Captain.
            </p>

            {/* Recruiter / Visitor Lens Filter */}
            <div style={{ marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.55rem' }}>
                <Sparkles size={13} color="#4FD1FF" />
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: '#58677B', letterSpacing: '0.08em' }}>
                  CUSTOMIZE VIEW BY FOCUS LENS
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {profile.lenses.map((lens) => {
                  const active = activeLens === lens.id;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      onClick={() => setActiveLens(lens.id)}
                      style={{
                        padding: '0.38rem 0.78rem',
                        borderRadius: '7px',
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.7rem',
                        cursor: 'pointer',
                        border: `1px solid ${active ? '#4FD1FF' : '#253041'}`,
                        background: active ? 'rgba(79,209,255,0.14)' : '#0E141D',
                        color: active ? '#4FD1FF' : '#92A1B5',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {lens.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.85rem' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Cpu size={15} />
                <span>Try Interactive Lab</span>
                <ArrowRight size={14} />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View 10 Projects
              </button>
              <button
                type="button"
                onClick={onOpenResume}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'rgba(63,185,80,0.08)',
                  color: '#3FB950',
                  border: '1px solid rgba(63,185,80,0.35)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  padding: '0.7rem 1.2rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                }}
              >
                <FileText size={15} />
                <span>Resume / PDF</span>
              </button>
            </div>

            {/* Social + Quick Copy Email */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem', fontSize: '0.82rem', color: '#58677B' }}>
              <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: '#92A1B5' }}>
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ color: '#92A1B5' }}>
                LinkedIn
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: copied ? '#3FB950' : '#92A1B5',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.82rem',
                }}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? 'Email Copied!' : profile.email}</span>
              </button>
            </div>
          </Motion.div>

          {/* Right: Live 3D 6-DOF Interactive Workcell */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            style={{ minWidth: 0, width: '100%' }}
          >
            <Suspense
              fallback={
                <div className="hud-panel" style={{ height: '390px', display: 'grid', placeItems: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: '#4FD1FF' }}>
                  Loading 6-DOF Digital Twin...
                </div>
              }
            >
              <RoboticWorkcell3D />
            </Suspense>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}

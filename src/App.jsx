import { useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import './App.css';
import { profile } from './data/portfolioData';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import EngineeringLab from './components/interactive/EngineeringLab';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';
import CommandPalette from './components/interactive/CommandPalette';
import ProjectModal from './components/interactive/ProjectModal';
import ResumeModal from './components/interactive/ResumeModal';

export default function App() {
  const [activeLens, setActiveLens] = useState('all');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const openHandler = () => setPaletteOpen(true);
    window.addEventListener('open-command-palette', openHandler);
    return () => window.removeEventListener('open-command-palette', openHandler);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(profile.email);
    setToast('Copied paarth.srivastava777@gmail.com');
    setTimeout(() => setToast(''), 2000);
  }, []);

  return (
    <div className="app-root">
      <Navbar
        activeLens={activeLens}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="no-print">
        <Hero
          activeLens={activeLens}
          setActiveLens={setActiveLens}
          onOpenResume={() => setResumeOpen(true)}
        />
        <About activeLens={activeLens} />
        <EngineeringLab />
        <Experience activeLens={activeLens} />
        <Projects activeLens={activeLens} onSelectProject={setSelectedProject} />
        <Skills activeLens={activeLens} />
        <Education />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        activeLens={activeLens}
        setActiveLens={setActiveLens}
        onOpenResume={() => setResumeOpen(true)}
        onSelectProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
      />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toast && (
        <div
          className="no-print"
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            right: '1.5rem',
            zIndex: 250,
            background: '#0E141D',
            border: '1px solid #3FB950',
            color: '#3FB950',
            padding: '0.6rem 1rem',
            borderRadius: '8px',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.75rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          }}
        >
          {toast}
        </div>
      )}

      <Analytics />
    </div>
  );
}

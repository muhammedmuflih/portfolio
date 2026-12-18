import React, { useCallback, useEffect, useState } from 'react';
import { SwarmParticleCanvas } from './components/SwarmParticleCanvas';
import { SwarmReplayOverlay } from './components/SwarmReplayOverlay';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { JourneySection } from './components/JourneySection';
import { TechLabSection } from './components/TechLabSection';
import { ContactSection } from './components/ContactSection';

const SECTION_IDS = ['home', 'about', 'projects', 'journey', 'skills', 'contact'];
const INTRO_STORAGE_KEY = 'muflih_swarm_intro_seen_v2';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [accent, setAccent] = useState<'cyan' | 'crimson'>('cyan');
  const [introActive, setIntroActive] = useState<boolean>(false);
  const closeIntro = useCallback(() => setIntroActive(false), []);

  // Sync CSS accent variables to root
  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  // Play the smooth medium-speed Swarm Build intro ONE TIME per visit (never repeats)
  useEffect(() => {
    try {
      const alreadySeen = sessionStorage.getItem(INTRO_STORAGE_KEY);
      if (!alreadySeen && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
        setIntroActive(true);
      }
    } catch {
      setIntroActive(true);
    }
  }, []);

  // IntersectionObserver section spy for navbar & particle morphing
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.15, 0.4, 0.65],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050507] text-white bg-architect-grid">
      {/* Live Swarm Antigravity Particle Morphing Universe */}
      <SwarmParticleCanvas activeSection={activeSection} accent={accent} />

      {/* Fixed Floating Pill Navigation */}
      <Navbar
        activeSection={activeSection}
        accent={accent}
        onToggleAccent={() => setAccent((prev) => (prev === 'cyan' ? 'crimson' : 'cyan'))}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection accent={accent} />
        <AboutSection />
        <ProjectsSection />
        <JourneySection />
        <TechLabSection />
        <ContactSection />
      </main>

      {/* One-Time Smooth Medium-Speed Swarm Build Intro */}
      <SwarmReplayOverlay
        active={introActive}
        onClose={closeIntro}
      />
    </div>
  );
}

export default App;

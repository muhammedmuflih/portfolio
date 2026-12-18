import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  accent: 'cyan' | 'crimson';
  onToggleAccent: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'journey', label: 'JOURNEY' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'contact', label: 'CONTACT' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  accent,
  onToggleAccent,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.06] bg-[#050507]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand mark */}
        <a href="#home" className="group flex items-center gap-2">
          <span className="accent-bg h-2 w-2 rounded-full transition-transform group-hover:scale-125" />
          <span className="font-mono text-sm font-semibold tracking-tight text-white">
            {PROFILE.brand}
          </span>
          <span className="rounded border border-white/15 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-white/70">
            {PROFILE.brandTag}
          </span>
        </a>

        {/* Center floating glass pill navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0b0c12]/90 px-2 py-1.5 shadow-lg lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-full px-3.5 py-1 font-mono text-[11px] tracking-widest transition-all ${
                  isActive
                    ? 'bg-white text-[#050507] font-semibold'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right controls: Accent mode switch (Cyan / Crimson) + Get In Touch pill */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={onToggleAccent}
            title={`Switch to ${accent === 'cyan' ? 'Crimson Cinema' : 'Cyan Cyber'} accent`}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] tracking-wider text-white/70 transition hover:border-white/25 hover:text-white"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                accent === 'cyan' ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' : 'bg-rose-500 shadow-[0_0_8px_#ef233c]'
              }`}
            />
            {accent === 'cyan' ? 'CYBER' : 'CINEMA'}
          </button>

          <a
            href="#contact"
            className="shrink-0 whitespace-nowrap rounded-full bg-white px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#050507] transition hover:scale-[1.03] hover:bg-white/90"
          >
            GET IN TOUCH
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onToggleAccent}
            aria-label="Switch accent palette"
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-white/75"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                accent === 'cyan' ? 'bg-cyan-400' : 'bg-rose-500'
              }`}
            />
            {accent === 'cyan' ? 'CYBER' : 'CINEMA'}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#07080d]/95 px-6 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 font-mono text-xs tracking-widest ${
                  activeSection === link.id
                    ? 'accent-bg-soft accent-text font-semibold'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-white py-2.5 text-center font-mono text-xs font-semibold tracking-wider text-[#050507]"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileDown, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  accent: 'cyan' | 'crimson';
}

export const HeroSection: React.FC<HeroSectionProps> = ({ accent }) => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-16"
    >
      {/* Subtle oversized background editorial watermark (subtle in Cyber, dramatic red in Cinema) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none overflow-hidden text-center"
      >
        <span
          className={`font-editorial block whitespace-nowrap text-[20vw] font-extrabold leading-none tracking-tighter ${
            accent === 'crimson' ? 'text-[#ef233c]/[0.14]' : 'text-white/[0.024]'
          }`}
        >
          PORTFOLIO
        </span>
      </div>

      {/* Soft ambient radial glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-5%] top-[16%] -z-10 h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{
          background:
            accent === 'crimson'
              ? 'radial-gradient(circle, rgba(239,35,60,0.22) 0%, rgba(5,5,7,0) 70%)'
              : 'radial-gradient(circle, rgba(34,211,238,0.16) 0%, rgba(5,5,7,0) 70%)',
        }}
      />

      {/* Main Hero Grid */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left Copy */}
        <motion.div
          initial={{ y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="z-10 min-w-0 text-center lg:col-span-7 lg:text-left"
        >
          {/* Status badge */}
          <div className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-left backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="accent-bg absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
              <span className="accent-bg relative inline-flex h-2 w-2 rounded-full" />
            </span>
            <span className="font-mono text-[11px] tracking-widest text-white/75">
              HELLO, I&apos;M {PROFILE.firstName} · AVAILABLE FOR FULL-STACK &amp; AI ROLES
            </span>
          </div>

          {/* Name only; scale with the viewport so no letters are clipped on phones. */}
          <h1 className="font-editorial w-full text-[clamp(2.6rem,12vw,6.2rem)] font-extrabold uppercase leading-none tracking-tight text-white">
            {PROFILE.displayLine1}
          </h1>

          {/* Subtitle & tagline */}
          <div className="mx-auto mt-6 max-w-xl space-y-2 lg:mx-0">
            <p className="text-lg font-medium text-white/90 sm:text-xl">
              {PROFILE.role}
            </p>
            <p className="text-base leading-relaxed text-white/55 sm:text-lg">
              {PROFILE.tagline}
            </p>
          </div>

          {/* 3 Signature Action Buttons matching Video 2 */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 font-mono text-xs font-semibold tracking-wider text-[#050507] transition hover:scale-[1.02] hover:bg-white/90"
            >
              EXPLORE PROJECTS
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href="#journey"
              className="accent-border accent-bg-soft accent-text inline-flex items-center gap-2 rounded-full border px-6 py-3 font-mono text-xs font-semibold tracking-wider transition hover:scale-[1.02] hover:brightness-125"
            >
              VIEW DEVELOPER JOURNEY
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 font-mono text-xs font-medium tracking-wider text-white/80 transition hover:border-white/35 hover:bg-white/[0.07] hover:text-white"
            >
              <Terminal className="h-3.5 w-3.5" />
              INITIALIZE CONTACT
            </a>
          </div>

          {/* Subtle Resume + Metrics Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 border-t border-white/[0.08] pt-6 lg:justify-start">
            <div>
              <p className="font-editorial text-2xl font-bold text-white">5+</p>
              <p className="font-mono text-[10px] tracking-widest text-white/45">
                AI &amp; WEB SYSTEMS
              </p>
            </div>
            <div className="h-7 w-px bg-white/10" />
            <div>
              <p className="font-editorial text-2xl font-bold text-white">Python</p>
              <p className="font-mono text-[10px] tracking-widest text-white/45">
                APPLIED AI PROJECTS
              </p>
            </div>
            <div className="h-7 w-px bg-white/10" />
            <div>
              <p className="font-editorial text-2xl font-bold text-white">TINOS</p>
              <p className="font-mono text-[10px] tracking-widest text-white/45">
                TINOS AI/ML INTERNSHIP
              </p>
            </div>
            <div className="h-7 w-px bg-white/10 hidden sm:block" />
            <a
              href={PROFILE.resumeUrl}
              download="Muflih_A_Resume.pdf"
              className="group inline-flex items-center gap-2 font-mono text-xs text-white/75 transition hover:text-white"
            >
              <FileDown className="accent-text h-4 w-4" />
              <span>DOWNLOAD RESUME</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          </div>
        </motion.div>

        {/* Right Anime Portrait Showcase (matching Video 2 aesthetic) */}
        <motion.div
          initial={{ scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[420px]">
            {/* Architectural dark portrait card */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#050507] shadow-2xl">
              {/* Top telemetry bar */}
              <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between bg-gradient-to-b from-[#050507]/90 via-[#050507]/45 to-transparent px-5 pt-4 pb-6 font-mono text-[10px] tracking-widest text-white/55">
                <span>// AVATAR_01</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  KERALA · IN
                </span>
              </div>

              {/* Stylized dark anime portrait — full uncropped frame */}
              <div className="relative bg-[#050507] pt-10">
                <img
                  src={`${import.meta.env.BASE_URL}muflih-anime.jpg`}
                  alt="Muflih A — Stylized Anime Developer Avatar"
                  width={864}
                  height={1152}
                  fetchPriority="high"
                  className="relative z-10 mx-auto h-auto max-h-[470px] w-full object-contain"
                />
                {/* Soft bottom vignette */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#050507] to-transparent" />
              </div>

              {/* Clean identity footer below portrait */}
              <div className="relative z-30 flex items-end justify-between gap-2 border-t border-white/[0.08] bg-[#07080d] px-5 py-4">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-white/45">
                    IDENTITY //
                  </p>
                  <p className="font-editorial text-lg font-bold tracking-tight text-white">
                    MUFLIH A
                  </p>
                </div>
                <div className="accent-border accent-bg-soft accent-text rounded-full border px-3 py-1 font-mono text-[10px] font-semibold backdrop-blur-md">
                  NEXT.JS · DJANGO · AI
                </div>
              </div>
            </div>

            {/* Subtle floating HUD corner brackets */}
            <div className="accent-border pointer-events-none absolute -left-2 -top-2 h-6 w-6 rounded-tl-xl border-l-2 border-t-2" />
            <div className="accent-border pointer-events-none absolute -bottom-2 -right-2 h-6 w-6 rounded-br-xl border-b-2 border-r-2" />
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Morph Indicator matching Video 2 */}
      <div className="mx-auto mt-10 flex w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.2em] text-white/40 sm:text-[11px]">
          // SCROLL DOWN TO TRIGGER SECTION PARTICLE MORPHING
        </p>
        <a
          href="#about"
          className="group flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/55 transition hover:text-white"
        >
          <span>SCROLL DOWN</span>
          <ArrowDown className="accent-text h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  );
};

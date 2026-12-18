import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Cpu,
  FileDown,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  MessageCircle,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type AboutTab = 'story' | 'philosophy' | 'education';

const PILLAR_META = [
  { icon: Code2, metric: 'Next.js · Django · PG' },
  { icon: Sparkles, metric: 'Whisper · Gemini · spaCy' },
  { icon: Cpu, metric: 'ResNet50 · scikit-learn' },
];

const PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Data & Discovery',
    detail: 'Clean preprocessing, EDA, TF-IDF / NLP intent design & schema modeling.',
  },
  {
    step: '02',
    title: 'AI / ML Intelligence',
    detail: 'Whisper STT, Gemini 1.5 Flash, Random Forest ensembles & ResNet50 CNNs.',
  },
  {
    step: '03',
    title: 'Full-Stack Architecture',
    detail: 'Next.js TypeScript UIs backed by Django REST, Flask-SocketIO & PostgreSQL.',
  },
  {
    step: '04',
    title: 'Project Delivery',
    detail: 'Role-based access, Email OTP, real-time streaming & stock-safe deployment.',
  },
];

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AboutTab>('story');

  return (
    <section id="about" className="relative overflow-x-clip py-24 sm:py-32">
      {/* Subtle section ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-72 w-[620px] -translate-x-1/2 rounded-full opacity-15 blur-[130px]"
        style={{ background: 'var(--accent-hex)' }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Eyebrow, Heading & Live Role Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-white/45">
              <span className="accent-bg h-px w-8" />
              <span>THE PHILOSOPHY &amp; BACKGROUND</span>
            </div>
            <h2 className="font-editorial text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              ABOUT MUFLIH<span className="accent-text">.</span>
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/10 bg-[#0b0d14]/90 px-4 py-2 font-mono text-[11px] text-white/75 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>OPEN TO FULL-STACK &amp; AI ENGINEER ROLES</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Architectural Dossier Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="group relative overflow-hidden rounded-3xl border border-white/12 bg-[#0a0c12]/95 shadow-2xl transition duration-500 hover:border-white/25">
              {/* Scanline sweep on hover */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-white/[0.06] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 animate-scanline" />

              {/* HUD Top Overlay */}
              <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between bg-gradient-to-b from-[#050507]/90 via-[#050507]/40 to-transparent px-5 pt-4 pb-6 font-mono text-[10px] tracking-[0.2em] text-white/60">
                <span>// DOSSIER_MFL</span>
                <span className="accent-border accent-bg-soft accent-text rounded-full border px-2.5 py-0.5 text-[9px] font-semibold backdrop-blur-md">
                  VERIFIED DEV
                </span>
              </div>

              {/* Anime Developer Avatar — Full Uncropped Portrait */}
              <div className="relative flex items-center justify-center overflow-hidden bg-[#050507] pt-11 pb-2">
                <img
                  src={`${import.meta.env.BASE_URL}muflih-anime.jpg`}
                  alt="Muflih A — Anime Developer Avatar"
                  className="mx-auto max-h-[440px] w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#08090e] to-transparent" />
              </div>

              {/* Clean Identity Title Bar below image (never overlaps portrait) */}
              <div className="flex items-end justify-between border-t border-white/10 bg-[#08090e] px-5 pt-4 pb-3">
                <div>
                  <p className="font-editorial text-xl font-extrabold text-white">MUFLIH A</p>
                  <p className="font-mono text-[10px] tracking-widest text-white/55">
                    FULL-STACK · AI / ML · GEN-AI
                  </p>
                </div>
                <span className="rounded-md border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[10px] text-white/80">
                  IST · UTC+5:30
                </span>
              </div>

              {/* Monospace Identity Metadata Block */}
              <div className="space-y-3 border-t border-white/[0.06] bg-[#08090e] px-5 pb-5 pt-3.5 font-mono text-xs">
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-2.5">
                  <span className="text-white/40">EDUCATION //</span>
                  <span className="text-right text-white/90">{PROFILE.educationShort}</span>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-2.5">
                  <span className="text-white/40">INTERNSHIP //</span>
                  <span className="text-right text-white/85">Tinos Software, Kochi</span>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-2.5">
                  <span className="text-white/40">CERTIFIED //</span>
                  <span className="accent-text text-right font-semibold">
                    One Million Prompters
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/40">BASE REGION //</span>
                  <span className="text-right text-white/85">
                    Kerala ({PROFILE.coordinates})
                  </span>
                </div>

                {/* Quick Action Dock */}
                <div className="grid grid-cols-4 gap-2 pt-3">
                  <a
                    href={PROFILE.resumeUrl}
                    download="Muflih_A_Resume.pdf"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] py-2 text-[10px] font-semibold text-white/85 transition hover:border-white/30 hover:bg-white/[0.09] hover:text-white"
                    title="Download Resume PDF"
                  >
                    <FileDown className="accent-text h-3.5 w-3.5" />
                    <span>CV</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] py-2 text-[10px] font-semibold text-white/85 transition hover:border-white/30 hover:bg-white/[0.09] hover:text-white"
                    title="GitHub Profile"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GIT</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] py-2 text-[10px] font-semibold text-white/85 transition hover:border-white/30 hover:bg-white/[0.09] hover:text-white"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>IN</span>
                  </a>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.08] py-2 text-[10px] font-semibold text-emerald-300 transition hover:border-emerald-400/50 hover:bg-emerald-400/15"
                    title="Message on WhatsApp"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WA</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Quote + Interactive Tabs + 3 Upgraded Pillar Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65 }}
            className="space-y-7 lg:col-span-7"
          >
            {/* Elevated Pull Quote Card with Left Accent Bar */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0e111a]/95 via-[#0a0c13]/95 to-[#07080d]/95 p-6 sm:p-7">
              <div className="accent-bg absolute bottom-6 left-0 top-6 w-1 rounded-r-full" />
              <blockquote className="pl-3 font-editorial text-2xl font-bold leading-snug text-white sm:text-3xl">
                &ldquo;{PROFILE.quote.before}
                <span className="accent-text">{PROFILE.quote.highlight1}</span>
                {PROFILE.quote.middle}
                <span className="accent-text">{PROFILE.quote.highlight2}</span>
                {PROFILE.quote.after}&rdquo;
              </blockquote>
              <div className="mt-4 flex items-center justify-between pl-3 font-mono text-[11px] text-white/45">
                <span>— MUFLIH A · FULL-STACK &amp; AI ENGINEER</span>
                <span className="hidden sm:inline">MALAPPURAM, KERALA</span>
              </div>
            </div>

            {/* Interactive Narrative Switcher Tabs */}
            <div className="rounded-3xl border border-white/10 bg-[#0a0c12]/90 p-5 sm:p-6">
              <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-4">
                {[
                  { id: 'story' as AboutTab, label: '01 // BACKGROUND', icon: Terminal },
                  { id: 'philosophy' as AboutTab, label: '02 // HOW I BUILD', icon: Workflow },
                  { id: 'education' as AboutTab, label: '03 // CREDENTIALS', icon: GraduationCap },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-wider transition-all ${
                        isActive
                          ? 'accent-border accent-bg-soft accent-text font-semibold'
                          : 'border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 min-h-[168px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'story' && (
                    <motion.div
                      key="story"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3.5 text-sm leading-relaxed text-white/70 sm:text-[15px]"
                    >
                      <p>{PROFILE.aboutParagraphs[0]}</p>
                      <p>{PROFILE.aboutParagraphs[1]}</p>
                    </motion.div>
                  )}

                  {activeTab === 'philosophy' && (
                    <motion.div
                      key="philosophy"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3.5 text-sm leading-relaxed text-white/70 sm:text-[15px]"
                    >
                      <p>{PROFILE.aboutParagraphs[2]}</p>
                      <p>
                        I pair solid backend engineering (<span className="text-white">Django REST, Flask, PostgreSQL</span>) with AI-native rapid iteration (<span className="text-white">Cursor, Claude, Antigravity</span>) to turn ideas into deployed, reliable software — never stopping at notebooks when a real user needs a product.
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'education' && (
                    <motion.div
                      key="education"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                    >
                      <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4">
                        <p className="accent-text font-mono text-[10px] tracking-widest">
                          PURSUING · DEGREE
                        </p>
                        <p className="mt-1 font-editorial text-sm font-bold text-white">
                          Bachelor of Computer Applications (BCA)
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-white/50">
                          Mangalayatan University
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4">
                        <p className="accent-text font-mono text-[10px] tracking-widest">
                          2024 – 2025 · DIPLOMA
                        </p>
                        <p className="mt-1 font-editorial text-sm font-bold text-white">
                          AI &amp; Data Science Diploma
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-white/50">
                          Learn Logic AI · Malappuram
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4 sm:col-span-2">
                        <p className="accent-text font-mono text-[10px] tracking-widest">
                          GLOBAL AI CERTIFICATION
                        </p>
                        <p className="mt-1 font-editorial text-sm font-bold text-white">
                          One Million Prompters — Prompt Engineering for AI Systems
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-white/50">
                          Dubai Centre for AI &amp; Dubai Future Foundation
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* 3 Upgraded Interactive Core Pillar Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PROFILE.pillars.map((pillar, idx) => {
                const Icon = PILLAR_META[idx]?.icon ?? Layers;
                const metric = PILLAR_META[idx]?.metric ?? '';
                return (
                  <div
                    key={pillar.index}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d14]/95 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[#10131e]"
                  >
                    {/* Top hover glow bar */}
                    <div className="accent-bg absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />

                    <div>
                      <div className="flex items-center justify-between">
                        <span className="accent-text font-mono text-[10px] font-semibold tracking-widest">
                          {pillar.index} //
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/75 transition group-hover:border-white/25 group-hover:text-white">
                          <Icon className="accent-text h-4 w-4" />
                        </span>
                      </div>

                      <p className="mt-3 font-mono text-[10px] tracking-widest text-white/45">
                        {pillar.label}
                      </p>
                      <h3 className="mt-1 font-editorial text-base font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-white/55">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[10px] text-white/60">
                      {metric}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Step End-to-End Engineering Pipeline Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="mt-10 rounded-3xl border border-white/10 bg-[#090b11]/90 p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-white/45">
            <span>// END-TO-END EXECUTION ARCHITECTURE</span>
            <span className="hidden sm:inline">FROM RAW DATA TO DEPLOYED PRODUCT</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PIPELINE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-white/20 hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-2 font-mono text-[10px]">
                  <span className="accent-bg-soft accent-text rounded px-1.5 py-0.5 font-bold">
                    {item.step}
                  </span>
                  <span className="font-semibold tracking-wider text-white/85 uppercase">
                    {item.title}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/55">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

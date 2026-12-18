import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronRight, MapPin, Calendar } from 'lucide-react';
import { CERTIFICATIONS, JOURNEY_STAGES } from '../data/portfolioData';

export const JourneySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(3); // Default to Industry Internship / Tinos or Stage 01
  const current = JOURNEY_STAGES[selectedIndex];

  return (
    <section id="journey" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-white/45">
            <span className="accent-bg h-px w-8" />
            <span>EVOLUTION &amp; TECHNICAL MILESTONES</span>
          </div>
          <h2 className="font-editorial text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            MY DEVELOPER JOURNEY
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base">
            An interactive roadmap tracing my progression from science foundations and AI/Data Science training to an industry internship and full-stack projects.
          </p>
        </motion.div>

        {/* Interactive Split-Pane Milestone Explorer (matching Video 2) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Selectable Stages */}
          <div className="space-y-2.5 lg:col-span-5">
            <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-white/45">
              CHOOSE MILESTONE // 01 — 0{JOURNEY_STAGES.length}
            </p>
            {JOURNEY_STAGES.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.stage}
                  onClick={() => setSelectedIndex(idx)}
                  className={`group flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${
                    isSelected
                      ? 'accent-border accent-bg-soft shadow-lg'
                      : 'border-white/[0.08] bg-[#0a0c12]/85 hover:border-white/20 hover:bg-[#0f121b]'
                  }`}
                >
                  <div className="min-w-0 pr-3">
                    <div className="flex items-center gap-3 font-mono text-[10px]">
                      <span className={isSelected ? 'accent-text font-bold' : 'text-white/45'}>
                        {item.stage}
                      </span>
                      <span className="text-white/35">·</span>
                      <span className="truncate text-white/50">{item.tag}</span>
                    </div>
                    <h3
                      className={`mt-1.5 truncate font-editorial text-sm font-bold sm:text-base ${
                        isSelected ? 'text-white' : 'text-white/80 group-hover:text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-white/45">
                      {item.organization}
                    </p>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected ? 'accent-text translate-x-0.5' : 'text-white/25 group-hover:text-white/60'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Animated Dossier Panel */}
          <div className="lg:col-span-7">
            <div className="sticky top-24 min-h-[470px] overflow-hidden rounded-3xl border border-white/12 bg-[#0a0c12]/95 p-6 shadow-2xl sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.stage}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    {/* Dossier Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                      <span className="accent-text font-mono text-xs font-semibold tracking-[0.2em]">
                        // DOSSIER // {current.stage}
                      </span>
                      <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-white/70">
                        {current.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-editorial text-2xl font-extrabold text-white sm:text-3xl">
                      {current.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs text-white/55">
                      <span className="text-white/85">{current.organization}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="accent-text h-3.5 w-3.5" />
                        {current.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="accent-text h-3.5 w-3.5" />
                        {current.location}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-white/70 sm:text-base">
                      {current.summary}
                    </p>

                    {/* Verified Technical Highlights */}
                    <div className="mt-7">
                      <p className="font-mono text-[10px] tracking-[0.22em] text-white/45">
                        VERIFIED TECHNICAL HIGHLIGHTS:
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {current.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-3 text-sm text-white/80">
                            <span className="accent-bg mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Technology Ecosystem Chips */}
                  <div className="mt-8 border-t border-white/[0.08] pt-5">
                    <p className="font-mono text-[10px] tracking-[0.22em] text-white/45">
                      TECHNOLOGY ECOSYSTEM:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {current.ecosystem.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-white/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Recognitions & Credentials Strip (editorial nod to Video 1's Recognition section) */}
        <div className="mt-20 rounded-3xl border border-white/10 bg-[#090b11]/90 p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-white/45">
                <Award className="accent-text h-3.5 w-3.5" />
                <span>CREDENTIALS &amp; RECOGNITION</span>
              </div>
              <h3 className="font-editorial text-xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
                THE WORK.
                <br />
                THE <span className="accent-text">CREDENTIALS.</span>
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-white/55">
                Certifications, internship experience, and academic milestones grounding my AI and full-stack engineering practice.
              </p>
            </div>

            <div className="divide-y divide-white/[0.07] lg:col-span-8">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-medium text-white">{cert.title}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-white/50">
                      {cert.issuer}
                      {cert.credentialId ? ` · ID: ${cert.credentialId}` : ''}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-white/70">
                      {cert.badge}
                    </span>
                    <span className="accent-border accent-bg-soft accent-text rounded border px-2.5 py-0.5 font-mono text-[10px] font-semibold">
                      {cert.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, X, CheckCircle2, Layers } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';

const CATEGORIES: ProjectCategory[] = [
  'ALL WORK',
  'FULL-STACK & CLOUD',
  'AI & GENERATIVE AI',
  'DEEP LEARNING & CV',
  'NLP & ANALYTICS',
];

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('ALL WORK');
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === 'ALL WORK'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const flagship = selectedCategory === 'ALL WORK' ? filtered[0] : null;
  const gridProjects = flagship ? filtered.slice(1) : filtered;

  return (
    <section id="projects" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header + Filter Bar matching Video 2 */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            whileInView={{ opacity: [0.65, 1], y: [20, 0] }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-white/45">
              <span className="accent-bg h-px w-8" />
              <span>SELECTED PORTFOLIO // {PROJECTS.length} PROJECTS</span>
            </div>
            <h2 className="font-editorial text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
              FEATURED
              <br />
              PROJECTS
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/55 sm:text-base">
              Explore my work in e-commerce, audio processing and computer vision. Each case study explains the problem, the tools I used and how the solution works.
            </p>
          </motion.div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              const label = cat === 'ALL WORK' ? `ALL WORK (${PROJECTS.length})` : cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full border px-4 py-2 font-mono text-[11px] tracking-wider transition-all ${
                    isActive
                      ? 'border-white bg-white font-semibold text-[#050507]'
                      : 'border-white/12 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Full-Width Featured Project Card (EVOQUE) */}
        {flagship && (
          <motion.article
            layout
            whileInView={{ opacity: [0.65, 1], y: [24, 0] }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
            className="group mt-12 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d14]/95 transition hover:border-white/25"
          >
            {/* Top Visual Banner */}
            <div className="relative h-[320px] w-full border-b border-white/10 sm:h-[370px]">
              <div className="absolute left-5 top-5 z-20 flex items-center gap-2">
                <span className="rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-md">
                  {flagship.year}
                </span>
                <span className="accent-border accent-bg-soft accent-text rounded-full border px-3 py-1 font-mono text-[10px] font-semibold backdrop-blur-md">
                  {flagship.category}
                </span>
              </div>
              <ProjectVisual type={flagship.visualType} />
            </div>

            {/* Bottom Content */}
            <div className="p-6 sm:p-8">
              <p className="accent-text font-mono text-[10px] font-semibold tracking-[0.2em]">
                {flagship.subtitle}
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-bold text-white sm:text-3xl">
                {flagship.title}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60 sm:text-base">
                {flagship.description}
              </p>

              {/* Tech Stack Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {flagship.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-white/75"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Row */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <button
                  onClick={() => setActiveCaseStudy(flagship)}
                  className="group/btn inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-white transition hover:opacity-85"
                >
                  <span>READ CASE STUDY</span>
                  <ArrowRight className="accent-text h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </button>

                {flagship.liveUrl && (
                  <a
                    href={flagship.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="accent-text inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider hover:underline"
                  >
                    VISIT EVOQUE <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {flagship.visibility && (
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] tracking-wider text-white/70">
                    {flagship.visibility}
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        )}

        {/* 2-Column Project Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2">
          {gridProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              whileInView={{ opacity: [0.65, 1], y: [24, 0] }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d14]/95 transition duration-300 hover:-translate-y-1 hover:border-white/25"
            >
              {/* Visual Banner */}
              <div className="relative h-[260px] w-full border-b border-white/10">
                <div className="absolute left-4 top-4 z-20 flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-md">
                    {project.year}
                  </span>
                  <span className="accent-border accent-bg-soft accent-text rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
                <ProjectVisual type={project.visualType} />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="accent-text font-mono text-[10px] font-semibold tracking-[0.18em]">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-2 font-editorial text-xl font-bold text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-white/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                  <button
                    onClick={() => setActiveCaseStudy(project)}
                    className="group/btn inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-white transition hover:opacity-85"
                  >
                    <span>READ CASE STUDY</span>
                    <ArrowRight className="accent-text h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] text-cyan-200 transition hover:border-cyan-400/60"
                    >
                      LIVE SITE <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] text-cyan-200 transition hover:border-cyan-400/60">
                      WATCH DEMO <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-white/75 transition hover:border-white/30 hover:text-white"
                    >
                      <Github className="h-3 w-3" />
                      GITHUB
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  )}
                  {!project.liveUrl && !project.demoUrl && !project.githubUrl && (
                    <span className="font-mono text-[10px] text-white/45">
                      {project.visibility}
                    </span>
                  )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeCaseStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCaseStudy(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0a0c12] p-6 shadow-2xl sm:p-8"
            >
              <button
                onClick={() => setActiveCaseStudy(null)}
                aria-label="Close case study"
                className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/5 p-2 text-white/70 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                <span className="accent-border accent-bg-soft accent-text rounded-full border px-3 py-1 font-semibold">
                  {activeCaseStudy.category}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/70">
                  {activeCaseStudy.year}
                </span>
              </div>

              <h3 className="mt-4 pr-10 font-editorial text-2xl font-extrabold text-white sm:text-3xl">
                {activeCaseStudy.title}
              </h3>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-white/45">
                    01 // OVERVIEW
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {activeCaseStudy.caseStudy.overview}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-white/45">
                    02 // ENGINEERING CHALLENGE
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {activeCaseStudy.caseStudy.challenge}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-white/45">
                    03 // SYSTEM ARCHITECTURE
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeCaseStudy.caseStudy.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm text-white/75">
                        <Layers className="accent-text mt-0.5 h-4 w-4 shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-white/45">
                    04 // PROJECT HIGHLIGHTS
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {activeCaseStudy.caseStudy.impact.map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-xs leading-relaxed text-white/80"
                      >
                        <CheckCircle2 className="accent-text mb-2 h-4 w-4" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {activeCaseStudy.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {activeCaseStudy.liveUrl && (
                    <a
                      href={activeCaseStudy.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-cyan-200 px-4 py-2 font-mono text-xs font-semibold text-[#050507] transition hover:bg-cyan-100"
                    >
                      LIVE SITE <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {activeCaseStudy.demoUrl && (
                    <a href={activeCaseStudy.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cyan-200 px-4 py-2 font-mono text-xs font-semibold text-[#050507] transition hover:bg-cyan-100">
                      WATCH DEMO <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {activeCaseStudy.githubUrl && (
                    <a
                      href={activeCaseStudy.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-mono text-xs font-semibold text-[#050507] transition hover:bg-white/90"
                    >
                      <Github className="h-3.5 w-3.5" />
                      VIEW ON GITHUB
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

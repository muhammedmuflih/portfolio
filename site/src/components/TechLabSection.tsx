import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TECH_CONSTELLATION, TechCategory, TechNode } from '../data/portfolioData';

const TECH_CATEGORIES: TechCategory[] = [
  'ALL TECHNOLOGIES',
  'FRONTEND ENGINEERING',
  'BACKEND & DATABASE',
  'AI / ML & NLP',
  'TOOLS & AI WORKFLOW',
];

export const TechLabSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('ALL TECHNOLOGIES');
  const [hoveredNode, setHoveredNode] = useState<TechNode | null>(null);

  return (
    <section id="skills" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header matching Video 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-white/45">
            <span className="accent-bg h-px w-8" />
            <span>INTERACTIVE CONSTELLATION // NO CARDS</span>
          </div>
          <h2 className="font-editorial text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            TECHNOLOGY LAB
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base">
            A dynamic floating constellation of technologies used across my full-stack, AI/ML, and speech projects.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {TECH_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-4 py-2 font-mono text-[11px] tracking-wider transition-all ${
                  isActive
                    ? 'accent-border accent-bg-soft accent-text font-semibold'
                    : 'border-white/12 bg-white/[0.03] text-white/60 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Live Architectural Inspection Readout */}
        <div className="mt-6 flex min-h-[58px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#090b11]/90 px-5 py-3 font-mono text-xs">
          {hoveredNode ? (
            <>
              <div className="flex items-center gap-3">
                <span
                  style={{ backgroundColor: hoveredNode.color }}
                  className="h-2.5 w-2.5 rounded-full shadow-lg"
                />
                <span className="font-semibold text-white">{hoveredNode.name}</span>
                <span className="text-white/35">//</span>
                <span className="text-white/75">{hoveredNode.role}</span>
              </div>
              <span className="accent-text text-[11px]">USED IN: {hoveredNode.usedIn}</span>
            </>
          ) : (
            <span className="tracking-widest text-white/45">
              // HOVER OR TAP ANY FLOATING LOGO TO INSPECT ARCHITECTURAL SPECIFICATIONS
            </span>
          )}
        </div>

        {/* Floating Constellation Stage (Desktop) */}
        <div className="relative mt-6 hidden h-[470px] w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#07080e]/90 via-[#050508]/95 to-[#07080e]/90 md:block">
          {/* Faint radial center glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[100px]"
            style={{
              background: hoveredNode ? hoveredNode.color : 'var(--accent-hex)',
            }}
          />

          {/* Faint connecting constellation lines to hovered node */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {hoveredNode &&
              TECH_CONSTELLATION.filter(
                (n) => n.id !== hoveredNode.id && n.category === hoveredNode.category
              ).map((peer) => (
                <line
                  key={peer.id}
                  x1={`${hoveredNode.x}%`}
                  y1={`${hoveredNode.y}%`}
                  x2={`${peer.x}%`}
                  y2={`${peer.y}%`}
                  stroke={hoveredNode.color}
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              ))}
          </svg>

          {/* Floating Tech Logos */}
          {TECH_CONSTELLATION.map((node) => {
            const matches =
              selectedCategory === 'ALL TECHNOLOGIES' || node.category === selectedCategory;
            const isHovered = hoveredNode?.id === node.id;

            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setHoveredNode(node)}
                onFocus={() => setHoveredNode(node)}
                onClick={() => setHoveredNode(node)}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  animationDelay: `${node.delay}s`,
                }}
                className={`animate-float-slow group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 transition-all duration-300 focus:outline-none ${
                  matches ? 'opacity-100 scale-100' : 'opacity-20 scale-90 pointer-events-none'
                }`}
              >
                <div
                  style={{
                    borderColor: isHovered ? node.color : 'rgba(255,255,255,0.12)',
                    boxShadow: isHovered ? `0 0 28px -4px ${node.color}` : 'none',
                  }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border bg-[#0c0e16]/90 backdrop-blur-md transition-transform duration-300 group-hover:scale-110"
                >
                  <span
                    style={{ color: node.color }}
                    className="font-mono text-sm font-bold tracking-tight"
                  >
                    {node.short}
                  </span>
                </div>
                <span
                  className={`whitespace-nowrap font-mono text-[10px] tracking-wider transition-colors ${
                    isHovered ? 'text-white font-semibold' : 'text-white/55 group-hover:text-white'
                  }`}
                >
                  {node.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean Responsive Grid for Mobile */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:hidden">
          {TECH_CONSTELLATION.filter(
            (n) => selectedCategory === 'ALL TECHNOLOGIES' || n.category === selectedCategory
          ).map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setHoveredNode(node)}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0b0d14] p-3.5 text-left transition hover:border-white/25"
            >
              <span
                style={{ color: node.color, borderColor: `${node.color}40` }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-black/50 font-mono text-xs font-bold"
              >
                {node.short}
              </span>
              <span className="truncate font-mono text-xs text-white/85">{node.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

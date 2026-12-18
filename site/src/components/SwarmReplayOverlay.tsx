import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface SwarmReplayOverlayProps {
  active: boolean;
  onClose: () => void;
}

interface TargetBox {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  agent: string;
}

interface ActiveAgent {
  id: number;
  name: string;
  color: string;
  x: number;
  y: number;
}

const AGENT_ROSTER = [
  { name: 'Architect', color: '#22d3ee' },
  { name: 'Typography', color: '#f43f5e' },
  { name: 'Shaders', color: '#a855f7' },
  { name: 'Motion', color: '#f59e0b' },
  { name: 'Grid', color: '#10b981' },
  { name: 'AI-Sync', color: '#38bdf8' },
  { name: 'Dossier', color: '#fb7185' },
  { name: 'Vision', color: '#34d399' },
  { name: 'Tokens', color: '#c084fc' },
  { name: 'Swarm', color: '#facc15' },
  { name: 'Layout', color: '#60a5fa' },
  { name: 'Tailwind', color: '#2dd4bf' },
  { name: 'React', color: '#67e8f9' },
  { name: 'Lighting', color: '#fb923c' },
  { name: 'Canvas', color: '#818cf8' },
  { name: 'Polish', color: '#4ade80' },
];

const TOTAL_LAYERS = 64;
const TICK_MS = 650; // Smooth, user-friendly medium speed

const SELECTOR =
  'header a, header button, main h1, main h2, main h3, main p, main blockquote, main a, main button, main img';

function scanVisibleDomTargets(): Array<{ x: number; y: number; w: number; h: number }> {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const nodes = Array.from(document.querySelectorAll(SELECTOR));
  const rects: Array<{ x: number; y: number; w: number; h: number }> = [];

  for (const el of nodes) {
    if ((el as HTMLElement).closest('[data-swarm-overlay="true"]')) continue;
    const r = el.getBoundingClientRect();
    if (
      r.width >= 28 &&
      r.height >= 18 &&
      r.width <= vw * 0.9 &&
      r.height <= vh * 0.8 &&
      r.bottom > 16 &&
      r.top < vh - 40 &&
      r.right > 16 &&
      r.left < vw - 16
    ) {
      rects.push({
        x: Math.round(r.left),
        y: Math.round(r.top),
        w: Math.round(r.width),
        h: Math.round(r.height),
      });
    }
  }

  for (let i = rects.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rects[i], rects[j]] = [rects[j], rects[i]];
  }

  return rects;
}

export const SwarmReplayOverlay: React.FC<SwarmReplayOverlayProps> = ({
  active,
  onClose,
}) => {
  const [agents, setAgents] = useState<ActiveAgent[]>([]);
  const [activeBoxes, setActiveBoxes] = useState<TargetBox[]>([]);
  const [builtLayers, setBuiltLayers] = useState(0);
  const [agentCount, setAgentCount] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [guidePos, setGuidePos] = useState<{ x: number; y: number } | null>(null);

  const boxIdRef = useRef(1);

  const initAgents = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    return AGENT_ROSTER.map((a, idx) => ({
      id: idx,
      name: a.name,
      color: a.color,
      x: vw * 0.5 + Math.cos((idx / AGENT_ROSTER.length) * Math.PI * 2) * (vw * 0.26),
      y: vh * 0.5 + Math.sin((idx / AGENT_ROSTER.length) * Math.PI * 2) * (vh * 0.22),
    }));
  }, []);

  useEffect(() => {
    if (!active) {
      setAgents([]);
      setActiveBoxes([]);
      setBuiltLayers(0);
      setAgentCount(0);
      setCompleted(false);
      setGuidePos(null);
      return;
    }

    setBuiltLayers(0);
    setCompleted(false);
    setAgents(initAgents());

    let layers = 0;
    let tickCount = 0;
    let finishTimeout: number | undefined;

    const runStep = () => {
      tickCount += 1;
      setAgentCount(Math.min(AGENT_ROSTER.length, 4 + tickCount * 2));

      const domTargets = scanVisibleDomTargets();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const picks = Math.min(5, Math.max(3, domTargets.length));
      const newBoxes: TargetBox[] = [];

      for (let k = 0; k < picks; k++) {
        const rect = domTargets[k] ?? {
          x: Math.round(90 + Math.random() * (vw - 280)),
          y: Math.round(90 + Math.random() * (vh - 200)),
          w: Math.round(130 + Math.random() * 190),
          h: Math.round(34 + Math.random() * 80),
        };
        const rosterItem = AGENT_ROSTER[(tickCount * 3 + k * 2) % AGENT_ROSTER.length];
        newBoxes.push({
          id: boxIdRef.current++,
          x: rect.x,
          y: rect.y,
          w: rect.w,
          h: rect.h,
          color: rosterItem.color,
          agent: rosterItem.name,
        });
      }

      if (newBoxes.length > 0) {
        setGuidePos({ x: newBoxes[0].x, y: newBoxes[0].y });
      }
      setActiveBoxes(newBoxes);

      setAgents((prev) =>
        prev.map((ag, idx) => {
          const assigned = newBoxes[idx % newBoxes.length];
          const alt = domTargets[(idx * 2 + tickCount) % Math.max(1, domTargets.length)];
          const destX =
            assigned && idx < newBoxes.length * 2
              ? assigned.x + assigned.w * (0.25 + ((idx * 19) % 55) / 100)
              : alt
              ? alt.x + alt.w * 0.5
              : 80 + Math.random() * (vw - 160);
          const destY =
            assigned && idx < newBoxes.length * 2
              ? assigned.y + assigned.h * (0.25 + ((idx * 23) % 55) / 100)
              : alt
              ? alt.y + alt.h * 0.5
              : 80 + Math.random() * (vh - 160);

          return {
            ...ag,
            x: Math.max(20, Math.min(vw - 100, destX)),
            y: Math.max(20, Math.min(vh - 100, destY)),
          };
        })
      );

      // Calm medium pace: ~12 beats (~8 seconds) to reach 64 / 64 cleanly
      layers = Math.min(TOTAL_LAYERS, layers + 5 + (tickCount % 2));
      setBuiltLayers(layers);

      if (layers >= TOTAL_LAYERS) {
        window.clearInterval(interval);
        setBuiltLayers(TOTAL_LAYERS);
        setAgentCount(AGENT_ROSTER.length);
        setCompleted(true);
        setActiveBoxes([]);
        setGuidePos(null);

        // Auto-dismiss smoothly after showing 100% completion — plays once, never repeats
        finishTimeout = window.setTimeout(() => {
          onClose();
        }, 1500);
      }
    };

    // Start first gentle beat right away
    const firstBeat = window.setTimeout(runStep, 120);
    const interval = window.setInterval(runStep, TICK_MS);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(firstBeat);
      window.clearInterval(interval);
      if (finishTimeout) window.clearTimeout(finishTimeout);
      window.removeEventListener('keydown', onKey);
    };
  }, [active, initAgents, onClose]);

  const progressPct = Math.round((builtLayers / TOTAL_LAYERS) * 100);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          data-swarm-overlay="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
        >
          {/* Subtle dim while building */}
          {!completed && (
            <div className="absolute inset-0 bg-[#050507]/18 transition-opacity duration-500" />
          )}

          {/* Smooth Figma-style alignment laser guides */}
          {guidePos && !completed && (
            <>
              <motion.div
                animate={{ top: guidePos.y }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="absolute left-0 right-0 h-px bg-rose-500/45"
              />
              <motion.div
                animate={{ left: guidePos.x }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="absolute bottom-0 top-0 w-px bg-cyan-400/45"
              />
            </>
          )}

          {/* Real DOM Element Selection Boxes + Pixel Dimension Badges */}
          <AnimatePresence>
            {!completed &&
              activeBoxes.map((box) => (
                <motion.div
                  key={box.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  style={{
                    left: box.x,
                    top: box.y,
                    width: box.w,
                    height: box.h,
                    borderColor: box.color,
                    backgroundColor: `${box.color}10`,
                  }}
                  className="absolute rounded-md border"
                >
                  <span
                    style={{ borderColor: box.color }}
                    className="absolute -left-1 -top-1 h-2 w-2 rounded-[1px] border bg-white"
                  />
                  <span
                    style={{ borderColor: box.color }}
                    className="absolute -right-1 -top-1 h-2 w-2 rounded-[1px] border bg-white"
                  />
                  <span
                    style={{ borderColor: box.color }}
                    className="absolute -bottom-1 -left-1 h-2 w-2 rounded-[1px] border bg-white"
                  />
                  <span
                    style={{ borderColor: box.color }}
                    className="absolute -bottom-1 -right-1 h-2 w-2 rounded-[1px] border bg-white"
                  />
                  <span
                    style={{ backgroundColor: box.color }}
                    className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#050507] shadow-md"
                  >
                    {box.w} × {box.h}
                  </span>
                </motion.div>
              ))}
          </AnimatePresence>

          {/* Smooth Gliding Multiplayer AI Agent Cursors (Medium User-Friendly Speed) */}
          {!completed &&
            agents.slice(0, agentCount).map((agent, idx) => (
              <motion.div
                key={agent.id}
                animate={{ x: agent.x, y: agent.y, opacity: 1 }}
                initial={{ opacity: 0, x: agent.x, y: agent.y }}
                transition={{
                  duration: 0.78,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-0 top-0 z-10 flex items-start gap-1"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
                >
                  <path
                    d="M2 2L15.5 7.5L9.5 10L7 16L2 2Z"
                    fill={agent.color}
                    stroke="#050507"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
                {idx < 10 && (
                  <span
                    style={{ backgroundColor: agent.color }}
                    className="mt-2 whitespace-nowrap rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-tight text-[#050507] shadow-lg"
                  >
                    {agent.name}
                  </span>
                )}
              </motion.div>
            ))}

          {/* Clean Minimal Progress Pill */}
          <div className="pointer-events-auto fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-[#0a0c13]/95 px-4 py-2 shadow-[0_12px_45px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            <div className="flex -space-x-1.5">
              {AGENT_ROSTER.slice(0, 5).map((a) => (
                <span
                  key={a.name}
                  style={{ backgroundColor: a.color }}
                  className="h-2.5 w-2.5 rounded-full ring-2 ring-[#0a0c13]"
                />
              ))}
            </div>

            {completed ? (
              <span className="whitespace-nowrap font-mono text-xs text-emerald-300">
                ✓ Built by <strong className="text-white">{AGENT_ROSTER.length} agents</strong> ·{' '}
                {TOTAL_LAYERS} / {TOTAL_LAYERS} layers
              </span>
            ) : (
              <span className="whitespace-nowrap font-mono text-xs text-white/85">
                <strong className="text-white">{agentCount} agents</strong> · {builtLayers} /{' '}
                {TOTAL_LAYERS} layers
              </span>
            )}

            {!completed && (
              <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-white/10 sm:block">
                <div
                  className="accent-bg h-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Skip swarm build intro"
              className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/70 transition hover:bg-white/15 hover:text-white"
            >
              <span>Skip</span>
              <X className="h-3 w-3" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

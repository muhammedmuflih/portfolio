import React, { useEffect, useRef } from 'react';

interface SwarmParticleCanvasProps {
  activeSection: string;
  accent: 'cyan' | 'crimson';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  size: number;
  alpha: number;
  phase: number;
}

export const SwarmParticleCanvas: React.FC<SwarmParticleCanvasProps> = ({
  activeSection,
  accent,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRef = useRef(activeSection);
  const accentRef = useRef(accent);

  useEffect(() => {
    sectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    accentRef.current = accent;
  }, [accent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 55 : 95;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      tx: width * 0.5,
      ty: height * 0.5,
      size: 1.2 + (i % 3) * 0.65,
      alpha: 0.22 + (i % 5) * 0.11,
      phase: (i / count) * Math.PI * 2,
    }));

    const mouse = { x: -9999, y: -9999, active: false };
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onMouseLeave = () => {
      mouse.active = false;
    };
    const onScroll = () => {
      const current = window.scrollY;
      scrollVelocity = Math.max(-28, Math.min(28, (current - lastScrollY) * 0.45));
      lastScrollY = current;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    let time = 0;

    const computeTargets = (sec: string, t: number) => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const rBase = Math.min(width, height) * 0.34;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const ratio = i / particles.length;
        const angle = p.phase + t * 0.22;

        if (sec === 'home') {
          // Orbital halo around right-side portrait & subtle diagonal drift
          const rx = width > 900 ? width * 0.72 : cx;
          const ry = cy * 0.96;
          const ring = (i % 3 === 0 ? 0.62 : i % 3 === 1 ? 0.98 : 1.32) * rBase;
          p.tx = rx + Math.cos(angle) * ring;
          p.ty = ry + Math.sin(angle * 1.15) * ring * 0.78;
        } else if (sec === 'about') {
          // Architectural vertical helix framing center
          const strand = i % 2 === 0 ? 1 : -1;
          const yPos = ratio * height;
          p.tx = cx + Math.sin(ratio * Math.PI * 3 + t * 0.6) * width * 0.36 * strand;
          p.ty = yPos;
        } else if (sec === 'projects') {
          // Precision isometric dot matrix
          const cols = Math.ceil(Math.sqrt(particles.length * (width / Math.max(height, 1))));
          const rows = Math.ceil(particles.length / cols);
          const col = i % cols;
          const row = Math.floor(i / cols);
          p.tx = ((col + 0.5) / cols) * width + Math.sin(t + row) * 14;
          p.ty = ((row + 0.5) / rows) * height + Math.cos(t + col) * 12;
        } else if (sec === 'journey') {
          // Flowing timeline wave
          const xPos = ratio * width;
          const wave = Math.sin(ratio * Math.PI * 2.5 - t * 0.8) * height * 0.24;
          p.tx = xPos;
          p.ty = cy + wave + ((i % 5) - 2) * 28;
        } else if (sec === 'skills') {
          // Wide constellation scatter
          const orbit = rBase * (0.45 + (i % 7) * 0.18);
          p.tx = cx + Math.cos(p.phase * 2.1 + t * 0.12) * orbit * 1.55;
          p.ty = cy + Math.sin(p.phase * 1.7 - t * 0.1) * orbit * 0.9;
        } else {
          // Contact converging vortex
          const spiralR = (1 - ratio * 0.72) * rBase * 1.25;
          const theta = ratio * Math.PI * 6 + t * 0.45;
          p.tx = cx + Math.cos(theta) * spiralR * 1.3;
          p.ty = cy + Math.sin(theta) * spiralR * 0.85;
        }
      }
    };

    const render = () => {
      time += 0.016;
      scrollVelocity *= 0.92;
      computeTargets(sectionRef.current, time);

      ctx.clearRect(0, 0, width, height);

      const isCrimson = accentRef.current === 'crimson';
      const primaryRgb = isCrimson ? '239, 35, 60' : '34, 211, 238';
      const secondaryRgb = isCrimson ? '255, 110, 120' : '129, 140, 248';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.vx += (p.tx - p.x) * 0.012;
        p.vy += (p.ty - p.y) * 0.012 + scrollVelocity * 0.04;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const radius = 155;
          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (radius - dist) / radius;
            p.vx += (dx / dist) * force * 2.6;
            p.vy += (dy / dist) * force * 2.6;
          }
        }

        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;

        // Draw delicate connecting filaments to nearby neighbors
        for (let j = i + 1; j < Math.min(i + 8, particles.length); j++) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < 13500) {
            const lineAlpha = (1 - dSq / 13500) * 0.13;
            ctx.strokeStyle = `rgba(${primaryRgb}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        const rgb = i % 4 === 0 ? secondaryRgb : primaryRgb;
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
};

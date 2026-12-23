import React from 'react';
import {
  siChartdotjs,
  siClaude,
  siCursor,
  siDjango,
  siFlask,
  siGit,
  siGithub,
  siGoogle,
  siGooglegemini,
  siKeras,
  siMysql,
  siNextdotjs,
  siOpencv,
  siPandas,
  siPlotly,
  siPostgresql,
  siPython,
  siScikitlearn,
  siSocketdotio,
  siSpacy,
  siTailwindcss,
  siTensorflow,
  siTypescript,
} from 'simple-icons';
import { TechNode } from '../data/portfolioData';

type BrandIcon = { path: string; title: string };
type Logo = { icon: BrandIcon; color?: string } | { asset: string };

const logos: Record<TechNode['id'], Logo[]> = {
  nextjs: [{ icon: siNextdotjs }],
  typescript: [{ icon: siTypescript }],
  tailwind: [{ icon: siTailwindcss }],
  plotly: [{ icon: siPlotly }, { icon: siChartdotjs }],
  python: [{ icon: siPython }],
  django: [{ icon: siDjango }],
  flask: [{ icon: siFlask }, { icon: siSocketdotio }],
  postgresql: [{ icon: siPostgresql }],
  mysql: [{ icon: siMysql }],
  gemini: [{ icon: siGooglegemini }],
  whisper: [{ asset: 'openai.svg' }],
  tensorflow: [{ icon: siTensorflow }, { icon: siKeras }],
  sklearn: [{ icon: siScikitlearn }],
  spacy: [{ icon: siSpacy }],
  opencv: [{ icon: siOpencv }, { icon: siPandas }],
  git: [{ icon: siGit }, { icon: siGithub }],
  powerbi: [{ asset: 'power-bi.svg' }, { asset: 'excel.svg' }],
  antigravity: [{ icon: siGoogle }],
  cursor: [{ icon: siCursor }, { icon: siClaude }],
};

export const TechLogo: React.FC<{ node: TechNode; compact?: boolean }> = ({ node, compact = false }) => {
  const items = logos[node.id] ?? [];
  const size = compact ? (items.length > 1 ? 'h-4 w-4' : 'h-5 w-5') : (items.length > 1 ? 'h-5 w-5' : 'h-7 w-7');

  return (
    <span className="flex items-center justify-center gap-1" aria-hidden="true">
      {items.map((logo) => 'asset' in logo ? (
        <img
          key={logo.asset}
          src={`${import.meta.env.BASE_URL}tech-icons/${logo.asset}`}
          alt=""
          className={`${size} ${logo.asset === 'openai.svg' ? 'brightness-0 invert' : ''}`}
        />
      ) : (
        <svg
          key={logo.icon.title}
          viewBox="0 0 24 24"
          fill="currentColor"
          className={size}
          style={{ color: logo.color ?? node.color }}
        >
          <path d={logo.icon.path} />
        </svg>
      ))}
    </span>
  );
};

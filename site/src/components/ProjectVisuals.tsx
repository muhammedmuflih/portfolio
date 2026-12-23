import React from 'react';
import { ProjectItem } from '../data/portfolioData';

const visualDescriptions: Record<ProjectItem['visualType'], string> = {
  evoque: 'Concept illustration of the EVOQUE fashion storefront and its admin dashboard',
  stemvault: 'Concept illustration of a music studio showing separated vocal and instrumental waveforms',
  'video-source': 'Concept illustration of video frames being reviewed to find a source',
  transcriber: 'Concept illustration of a video transcript beside a podcast microphone',
  'voice-ai': 'Concept illustration of a multilingual voice assistant responding to speech',
  phishing: 'Concept illustration of a suspicious email flagged in an inbox',
  'currency-cnn': 'Concept illustration of a banknote being inspected by computer vision',
  'voice-bi': 'Concept illustration of a voice-enabled business analytics dashboard',
};

export const ProjectVisual: React.FC<{ type: ProjectItem['visualType'] }> = ({ type }) => (
  <div className="relative h-full w-full overflow-hidden bg-[#0b0d14]">
    <img
      src={`${import.meta.env.BASE_URL}project-images/${type}.webp`}
      alt={visualDescriptions[type]}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
    />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060a]/75 via-transparent to-[#05060a]/25" />
    <span className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/60 px-3 py-1 font-mono text-[10px] tracking-widest text-white/85 backdrop-blur-sm sm:bottom-5 sm:left-5">
      CONCEPT VISUAL
    </span>
  </div>
);

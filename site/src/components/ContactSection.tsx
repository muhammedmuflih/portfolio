import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [dispatchedUrl, setDispatchedUrl] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const text = [
      'Hello Muflih!',
      '',
      `*Name:* ${name.trim()}`,
      `*Contact:* ${email.trim()}`,
      '',
      '*Project Scope / Inquiry:*',
      message.trim(),
    ].join('\n');

    const waUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(text)}`;
    setDispatchedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
    }, 600);
  };

  return (
    <section id="contact" className="relative pt-24 pb-12 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header matching Video 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-white/45">
            <span className="accent-bg h-px w-8" />
            <span>INITIATE COLLABORATION</span>
          </div>
          <h2 className="font-editorial text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            GET IN TOUCH
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base">
            Interested in hiring a Full-Stack &amp; AI/ML Developer or collaborating on an intelligent web platform, voice AI, or automation product? Reach out directly.
          </p>
        </motion.div>

        {/* 2-Column Direct Channel + Terminal Dispatch Console */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Left: Direct Channel Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0a0c12]/95 p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-editorial text-xl font-bold text-white">Direct Channel</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/55 sm:text-sm">
                Copy my email, ping me directly on WhatsApp, or send an instant WhatsApp message through the dispatch console.
              </p>

              {/* Copy Email Box */}
              <div className="mt-6 flex items-center justify-between gap-2 rounded-2xl border border-white/12 bg-black/50 p-3.5">
                <span className="truncate font-mono text-xs text-white/90 sm:text-sm">
                  {PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="accent-bg inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[10px] font-bold tracking-wider text-[#050507] transition hover:brightness-110"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'COPIED' : 'COPY EMAIL'}
                </button>
              </div>

              {/* Metadata rows */}
              <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-5 font-mono text-xs">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/40">LOCATION:</span>
                  <span className="text-right text-white/85">{PROFILE.location}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/40">TIME ZONE:</span>
                  <span className="text-white/85">{PROFILE.timezone}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/40">PHONE:</span>
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="text-white/85 hover:text-white">
                    {PROFILE.phone}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/40">STATUS:</span>
                  <span className="accent-text font-semibold">{PROFILE.responseTime}</span>
                </div>
              </div>
            </div>

            {/* Verified Channels */}
            <div className="mt-8 border-t border-white/[0.08] pt-5">
              <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-white/40">
                VERIFIED CHANNELS
              </p>
              <div className="space-y-2 font-mono text-xs">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] px-3.5 py-2.5 text-emerald-200 transition hover:border-emerald-400/50 hover:bg-emerald-400/[0.12] hover:text-white"
                >
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                    WhatsApp
                  </span>
                  <span className="truncate text-[11px] text-emerald-300/85">{PROFILE.phone}</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 text-white/80 transition hover:border-white/25 hover:bg-white/[0.05] hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="accent-text h-3.5 w-3.5" />
                    GitHub
                  </span>
                  <span className="truncate text-[11px] text-white/45">{PROFILE.githubHandle}</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 text-white/80 transition hover:border-white/25 hover:bg-white/[0.05] hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin className="accent-text h-3.5 w-3.5" />
                    LinkedIn
                  </span>
                  <span className="truncate text-[11px] text-white/45">muflih-a</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 text-white/80 transition hover:border-white/25 hover:bg-white/[0.05] hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="accent-text h-3.5 w-3.5" />
                    Email
                  </span>
                  <span className="truncate text-[11px] text-white/45">{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 text-white/80 transition hover:border-white/25 hover:bg-white/[0.05] hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="accent-text h-3.5 w-3.5" />
                    Phone
                  </span>
                  <span className="truncate text-[11px] text-white/45">{PROFILE.phone}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Terminal Console Form matching Video 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="overflow-hidden rounded-3xl border border-white/10 bg-[#0a0c12]/95 lg:col-span-7"
          >
            {/* Console Title Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs tracking-wider text-white/60">
                  CONSOLE // WHATSAPP_DISPATCH
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {dispatchedUrl ? 'OPENED WHATSAPP' : 'WHATSAPP READY'}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-2.5 font-mono text-[11px] text-emerald-300">
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                  Direct WhatsApp Routing
                </span>
                <span className="text-emerald-200/90">{PROFILE.phone}</span>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-white/55"
                >
                  YOUR NAME / IDENTIFIER <span className="accent-text">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Carter / Hiring Lead"
                  className="w-full rounded-xl border border-white/12 bg-black/45 px-4 py-3.5 text-sm text-white placeholder-white/25 outline-none transition focus:border-white/40"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-white/55"
                >
                  YOUR EMAIL OR PHONE <span className="accent-text">*</span>
                </label>
                <input
                  id="contact-email"
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com or +91 ..."
                  className="w-full rounded-xl border border-white/12 bg-black/45 px-4 py-3.5 text-sm text-white placeholder-white/25 outline-none transition focus:border-white/40"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-white/55"
                >
                  MESSAGE TO MUFLIH (WHATSAPP) <span className="accent-text">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your role, full-stack / AI project, architectural goals, or timeline..."
                  className="w-full resize-none rounded-xl border border-white/12 bg-black/45 px-4 py-3.5 text-sm text-white placeholder-white/25 outline-none transition focus:border-white/40"
                />
              </div>

              {dispatchedUrl && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 font-mono text-xs text-emerald-300">
                  <span>
                    ✓ WhatsApp message ready for <strong>{PROFILE.phone}</strong>.
                  </span>
                  <a
                    href={dispatchedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 font-semibold text-[#050507] transition hover:bg-emerald-300"
                  >
                    OPEN WHATSAPP
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-400 py-4 font-mono text-xs font-bold tracking-[0.2em] text-[#050507] transition hover:bg-emerald-300"
              >
                <MessageCircle className="h-4 w-4" />
                <span>SEND VIA WHATSAPP</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer matching Video 2 */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-white">
              <span className="accent-bg h-2 w-2 rounded-full" />
              <span>muflih / MUFLIH A</span>
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-white/45">
              Junior Full-Stack Developer &amp; AI/ML Engineer · Malappuram, Kerala, India
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-wider text-white/60">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              GITHUB: @muhammedmuflih
            </a>
            <a
              href={PROFILE.resumeUrl}
              download="Muflih_A_Resume.pdf"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <FileDown className="accent-text h-3.5 w-3.5" />
              RESUME
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-white transition hover:border-white/35"
            >
              BACK TO TOP
              <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};

import React from 'react';
import { ShieldCheck, Mic, Cpu, BarChart3, ShoppingBag, Lock, Activity, CheckCircle2 } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

export const ProjectVisual: React.FC<{ type: ProjectItem['visualType'] }> = ({ type }) => {
  if (type === 'stemvault' || type === 'video-source' || type === 'transcriber') {
    const diagrams = {
      stemvault: {
        eyebrow: 'STEMVAULT AI · LOCAL DEMO',
        title: 'Separate. Compare. Listen.',
        steps: ['AUDIO SOURCE', 'DEMUCS', 'VOCALS + INSTRUMENTAL'],
        detail: 'React → Django → FFmpeg → PyTorch',
        color: 'from-violet-500/20',
      },
      'video-source': {
        eyebrow: 'AI VIDEO SOURCE FINDER · PROTOTYPE',
        title: 'From frames to candidate links.',
        steps: ['UPLOAD CLIP', 'OCR + FRAME HASH', 'HUMAN REVIEW'],
        detail: 'React → Django REST → OpenCV',
        color: 'from-cyan-500/20',
      },
      transcriber: {
        eyebrow: 'YOUTUBE VIDEO TRANSCRIBER · LOCAL DEMO',
        title: 'Transcript and media downloads.',
        steps: ['YOUTUBE URL', 'WHISPER', 'TXT · MP3 · MP4'],
        detail: 'Flask → yt-dlp → FFmpeg → Whisper',
        color: 'from-rose-500/20',
      },
    }[type];
    return (
      <div className={`relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br ${diagrams.color} via-[#0a1020] to-[#05060a] px-5 pb-5 pt-14 sm:px-7 sm:pb-6 sm:pt-16`}>
        <div className="font-mono text-[10px] tracking-widest text-white/50">{diagrams.eyebrow}</div>
        <div>
          <h4 className="font-editorial text-2xl font-bold text-white sm:text-3xl">{diagrams.title}</h4>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {diagrams.steps.map((step, index) => (
              <div key={step} className="rounded-xl border border-white/15 bg-white/[0.05] p-2.5 text-center font-mono text-[9px] text-white/80 sm:p-3 sm:text-[10px]">
                <span className="mb-1 block text-cyan-300">0{index + 1}</span>
                {step}
              </div>
            ))}
          </div>
        </div>
        <div className="font-mono text-[10px] text-white/45">{diagrams.detail}</div>
      </div>
    );
  }
  if (type === 'evoque') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0e1525] via-[#090d16] to-[#05060a] px-5 pb-5 pt-14 sm:px-7 sm:pb-6 sm:pt-16">
        {/* Subtle glow */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 left-10 h-44 w-44 rounded-full bg-indigo-500/15 blur-3xl" />

        {/* Browser Mockup Frame */}
        <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/10 bg-[#080a10]/95 shadow-2xl">
          {/* Mock Topbar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="font-mono text-[10px] tracking-widest text-white/45">
              EVOQUE.STORE // NEXT.JS + DJANGO REST + POSTGRESQL
            </span>
            <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-300">
              RBAC · LIVE
            </span>
          </div>

          {/* Split Storefront + Admin Telemetry */}
          <div className="grid flex-1 grid-cols-1 gap-4 p-4 sm:grid-cols-12 sm:p-6">
            {/* Storefront Hero Panel */}
            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-transparent p-4 sm:col-span-7">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                  <ShoppingBag className="h-3 w-3" />
                  EVOQUE COMMERCE ENGINE
                </div>
                <h4 className="mt-3 font-editorial text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Stock-Safe Storefront &amp; Order Control.
                </h4>
                <p className="mt-2 text-xs text-white/55">
                  Dynamic product variants, atomic COD inventory locking, and real-time order lifecycle tracking.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[10px]">
                <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-white/80">
                  Email OTP Verified
                </span>
                <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-white/80">
                  3-Tier RBAC
                </span>
                <span className="rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-emerald-300">
                  Inventory-Aware Checkout
                </span>
              </div>
            </div>

            {/* Admin Operations Card */}
            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0c101a] p-4 sm:col-span-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-white/50">
                  ADMIN TELEMETRY
                </span>
                <Lock className="h-3.5 w-3.5 text-cyan-400" />
              </div>

              <div className="my-3 space-y-2.5">
                {[
                  { label: 'Super Admin', state: 'FULL ACCESS', tone: 'text-cyan-300 bg-cyan-400/10' },
                  { label: 'Store Admin', state: 'INVENTORY + ORDERS', tone: 'text-indigo-300 bg-indigo-400/10' },
                  { label: 'Customer', state: 'OTP + COD TRACKING', tone: 'text-emerald-300 bg-emerald-400/10' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 font-mono text-[10px]"
                  >
                    <span className="text-white/85">{row.label}</span>
                    <span className={`rounded px-2 py-0.5 text-[9px] font-semibold ${row.tone}`}>
                      {row.state}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-white/45">
                <span>POSTGRESQL LEDGER</span>
                <span className="text-emerald-400">ORDER WORKFLOW</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'voice-ai') {
    const bars = [26, 52, 80, 44, 92, 64, 38, 86, 58, 72, 34, 90, 50, 66, 30, 76, 48, 84, 42, 60];
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#130f26] via-[#090913] to-[#05060a] px-5 pb-5 pt-14">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-white/55">
          <span className="inline-flex items-center gap-1.5 text-violet-300">
            <Mic className="h-3.5 w-3.5" />
            WHISPER MEDIUM · AUTO-LANG
          </span>
          <span className="rounded bg-white/5 px-2 py-0.5 text-cyan-300">GEMINI 1.5 FLASH</span>
        </div>

        {/* Audio Waveform Visualization */}
        <div className="relative z-10 my-4 flex h-20 items-center justify-center gap-1.5">
          {bars.map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="w-1.5 rounded-full bg-gradient-to-t from-violet-500 via-cyan-400 to-white/90 opacity-85"
            />
          ))}
        </div>

        {/* Pipeline Strip */}
        <div className="relative z-10 grid grid-cols-3 gap-2 font-mono text-[9px]">
          <div className="rounded-lg border border-white/10 bg-black/50 p-2 text-center">
            <p className="text-white/40">01 STT</p>
            <p className="mt-0.5 font-semibold text-white">Whisper</p>
          </div>
          <div className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 p-2 text-center">
            <p className="text-cyan-300/70">02 NLU</p>
            <p className="mt-0.5 font-semibold text-cyan-200">Gemini 1.5</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/50 p-2 text-center">
            <p className="text-white/40">03 TTS</p>
            <p className="mt-0.5 font-semibold text-white">Web Speech</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'phishing') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#081a18] via-[#080c12] to-[#05060a] px-5 pb-5 pt-14">
        <div className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-emerald-400/15 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            FLASK-SOCKETIO LIVE STREAM
          </span>
          <span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-bold text-emerald-300">
            RANDOM FOREST MODEL
          </span>
        </div>

        <div className="relative z-10 my-3 space-y-2 font-mono text-[10px]">
          {[
            { msg: 'urgent-verify-bank-account.xyz', tag: 'PHISHING', cls: 'border-rose-500/35 bg-rose-500/15 text-rose-300' },
            { msg: 'remote-hiring-deposit-offer.co', tag: 'JOB SCAM', cls: 'border-amber-400/35 bg-amber-400/15 text-amber-300' },
            { msg: 'github.com · security-advisory', tag: 'SAFE · WHITELIST', cls: 'border-emerald-400/35 bg-emerald-400/15 text-emerald-300' },
          ].map((item) => (
            <div
              key={item.msg}
              className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-black/45 px-3 py-2"
            >
              <span className="truncate pr-2 text-white/75">{item.msg}</span>
              <span className={`shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-semibold ${item.cls}`}>
                {item.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-white/45">
          <span>TF-IDF + ENSEMBLE ML</span>
          <span>SYNTHETIC DEMO DATA</span>
        </div>
      </div>
    );
  }

  if (type === 'currency-cnn') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1b100b] via-[#0b0a0f] to-[#05060a] px-5 pb-5 pt-14">
        <div className="pointer-events-none absolute left-0 top-0 h-44 w-44 rounded-full bg-amber-500/15 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
          <span className="inline-flex items-center gap-1.5 text-amber-300">
            <Cpu className="h-3.5 w-3.5" />
            RESNET50 TRANSFER LEARNING
          </span>
          <span className="text-white/50">TENSORFLOW / KERAS</span>
        </div>

        {/* Vision Scan Frame */}
        <div className="relative z-10 my-3 flex items-center justify-between rounded-xl border border-amber-400/25 bg-black/50 p-3.5">
          <div className="space-y-1.5">
            <p className="font-mono text-[9px] tracking-widest text-amber-300/80">
              SOFTMAX INFERENCE
            </p>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span className="font-editorial text-lg font-bold text-white">
                  MODEL PREVIEW
              </span>
            </div>
            <p className="font-mono text-[10px] text-white/50">
              Dense + Dropout · Flask Interface
            </p>
          </div>
          <div className="text-right font-mono">
            <p className="text-xl font-bold text-emerald-400">CNN</p>
            <p className="text-[9px] text-white/45">CLASSIFIER</p>
          </div>
        </div>

        <div className="relative z-10 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-amber-400 to-emerald-400" />
        </div>
      </div>
    );
  }

  // voice-bi (Tinos Software Internship)
  const chartCols = [42, 68, 55, 88, 74, 96, 82];
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0a1624] via-[#090b12] to-[#05060a] px-5 pb-5 pt-14">
      <div className="pointer-events-none absolute bottom-0 right-0 h-44 w-44 rounded-full bg-sky-400/15 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-sky-300">
          <BarChart3 className="h-3.5 w-3.5" />
          SPACY NLP + FLASK ANALYTICS
        </span>
        <span className="inline-flex items-center gap-1 text-white/50">
          <Activity className="h-3 w-3 text-cyan-400" />
          PLOTLY / CHART.JS
        </span>
      </div>

      {/* Simulated Voice Query Pill */}
      <div className="relative z-10 my-2.5 rounded-lg border border-white/10 bg-black/50 px-3 py-2 font-mono text-[10px] text-cyan-200">
        &gt; &ldquo;Generate monthly revenue insights by region&rdquo;
      </div>

      {/* Bar Chart Preview */}
      <div className="relative z-10 flex h-20 items-end justify-between gap-2 px-2">
        {chartCols.map((val, idx) => (
          <div key={idx} className="flex flex-1 flex-col items-center gap-1">
            <div
              style={{ height: `${val}%` }}
              className="w-full rounded-t-md bg-gradient-to-t from-sky-500/40 via-cyan-400/80 to-white/90"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

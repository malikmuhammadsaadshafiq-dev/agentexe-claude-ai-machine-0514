import Link from 'next/link'
import { ArrowRight, Shield, Zap, Lock } from 'lucide-react'
import HeroTerminal from '@/components/HeroTerminal'
import OSDetectButton from '@/components/OSDetectButton'

const MARQUEE_ITEMS = [
  'Screen capture', 'Mouse control', 'Keyboard automation', 'Multi-step planning',
  'Safety guardrails', 'Local-only mode', 'Task transcripts', 'Screenshot review',
  'Browser automation', 'File management', 'Email drafting', 'Calendar scheduling',
]

const STATS = [
  { value: "11,247', label: "tasks automated this week' },
  { value: "3m 18s', label: "median task completion' },
  { value: "94.1%', label: "success rate across all task types' },
]

const TRUST = [
  { icon: Shield, title: "Permission-first', body: "You define exactly which apps and domains Claude can access. Everything else is blocked by default.' },
  { icon: Zap, title: "Full task transcripts', body: "Every mouse click, keystroke, and decision is logged. Review what happened at any point.' },
  { icon: Lock, title: "Local-only option', body: "Run the agent entirely on-device. No screen data leaves your machine without explicit export.' },
]

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="min-h-[100dvh] grid grid-cols-1 lg:grid-cols-[55fr_45fr]">
        {/* Left — copy */}
        <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-24 py-20 lg:py-0">
          <div className="flex items-center gap-2 mb-7 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
            <span className="text-xs font-mono text-accent tracking-wider uppercase">
              Claude-powered desktop agent
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold tracking-tighter leading-[1.04] text-zinc-50">
            Your computer<br />
            <span className="text-zinc-400">does the work.</span>
          </h1>

          <p className="mt-6 text-lg text-zinc-400 leading-relaxed max-w-[42ch]">
            Agent.exe gives Claude direct control of your desktop — mouse, keyboard, screen —
            to complete any multi-step task while you stay focused on what matters.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <OSDetectButton compact />
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 border border-zinc-800 hover:border-zinc-700 px-5 py-2.5 rounded-lg transition-colors duration-150"
            >
              Watch demo
              <ArrowRight size={14} strokeWidth={2} />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-1 text-sm text-zinc-600">
            {STATS.map((s) => (
              <span key={s.label}>
                <span className="font-mono text-zinc-400">{s.value}</span>{' '}
                {s.label}
              </span>
            ))}
          </div>
        </div>

        {/* Right — terminal */}
        <div className="flex items-center justify-center px-6 sm:px-10 lg:px-12 py-14 lg:py-0 bg-zinc-900/25 border-t lg:border-t-0 lg:border-l border-zinc-800/40">
          <div className="w-full max-w-[540px]">
            <HeroTerminal />
            <p className="text-xs text-zinc-700 text-center mt-3 font-mono">
              live task simulation — rotates every 12 seconds
            </p>
          </div>
        </div>
      </section>

      {/* ── Marquee ──────────────────────────────────────────── */}
      <div className="border-y border-zinc-800/50 py-4 overflow-hidden bg-zinc-900/20">
        <div className="flex gap-8 animate-marquee whitespace-nowrap" aria-hidden>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="text-sm text-zinc-600 font-mono shrink-0">
              <span className="text-accent/40 mr-2">/</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Trust pillars ────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-24">
        <div className="mb-14">
          <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-3">
            Built-in safety
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-zinc-100 max-w-[26ch]">
            Control without blind trust
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-800/40 rounded-2xl overflow-hidden">
          {TRUST.map((t) => {
            const Icon = t.icon
            return (
              <div key={t.title} className="bg-zinc-950 p-8 flex flex-col gap-4">
                <div className="w-9 h-9 rounded-lg border border-zinc-800 bg-zinc-900 flex items-center justify-center">
                  <Icon size={17} className="text-accent" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-100 mb-1.5">{t.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{t.body}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="border-t border-zinc-800/50 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-20 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tighter text-zinc-100">
              Start automating in under 3 minutes.
            </h2>
            <p className="mt-2 text-zinc-500 max-w-[48ch]">
              Download Agent.exe, paste your Anthropic API key, type a task. That&apos;s it.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <OSDetectButton compact />
            <Link
              href="/safety"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 border border-zinc-800 hover:border-zinc-700 px-5 py-2.5 rounded-lg transition-colors duration-150"
            >
              Read safety model
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

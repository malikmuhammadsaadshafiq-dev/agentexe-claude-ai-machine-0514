import type { Metadata } from 'next'
import { ShieldCheck, Eye, FileText, Clock, Ban, UserCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: "Safety Model — Agent.exe',
  description: "How Agent.exe handles permissions, data retention, and human oversight for autonomous desktop control.',
}

const PRINCIPLES = [
  {
    icon: UserCheck,
    title: "Explicit permission scopes',
    body: "Before any task runs, you review and approve a permission manifest: which apps can be opened, which domains visited, which actions require a confirmation prompt. The agent cannot exceed those bounds — any attempt is logged and halted.',
  },
  {
    icon: Eye,
    title: "Transparent step-by-step execution',
    body: "Every mouse move, click, keystroke, and API call is written to a local transcript in real time. You can pause, replay, or roll back any step. Nothing happens invisibly.',
  },
  {
    icon: Ban,
    title: "Destructive action gating',
    body: "File deletion, form submission with payment info, sending emails to external recipients, and account-level changes require explicit human confirmation by default. These gates cannot be disabled in a single-click.',
  },
  {
    icon: FileText,
    title: "Full audit trail',
    body: "Transcripts are stored locally as structured JSON — every action timestamped and attributed. Export them any time. They are never transmitted to Agent.exe or Anthropic servers without your consent.',
  },
  {
    icon: Clock,
    title: "Task time limits',
    body: "Each task runs with a configurable maximum duration (default: 5 minutes). If the agent cannot complete the goal within the limit, it surfaces what it accomplished and stops — it does not spin indefinitely.',
  },
  {
    icon: ShieldCheck,
    title: "Local-only mode',
    body: "Enable local mode to prevent any screen data from being sent remotely. The Claude API receives only text descriptions that you approved during the permission setup. Your display stays on your device.',
  },
]

const RETENTION = [
  { label: "Screenshots', value: "Device only — never uploaded in local mode' },
  { label: "Task transcripts', value: "Local storage, deleted on request' },
  { label: "API prompts (cloud mode)', value: "Sent to Anthropic per their data policy' },
  { label: "Account email', value: "Stored encrypted, used only for auth' },
  { label: "Aggregate analytics', value: "Opt-in only, no PII, task content never included' },
]

export default function SafetyPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 py-20">
      <div className="max-w-[52ch] mb-20">
        <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-4">
          Safety model
        </p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-100 leading-tight mb-5">
          Autonomy with a kill switch.
        </h1>
        <p className="text-zinc-400 leading-relaxed">
          Giving an AI control of your desktop is a meaningful trust decision.
          Here is exactly how Agent.exe handles permissions, oversight, and your data.
        </p>
      </div>

      {/* Principles grid — asymmetric 2-col */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-800/40 rounded-2xl overflow-hidden mb-20">
        {PRINCIPLES.map((p) => {
          const Icon = p.icon
          return (
            <div key={p.title} className="bg-zinc-950 p-8 flex flex-col gap-4">
              <div className="w-9 h-9 rounded-lg border border-zinc-800 bg-zinc-900 flex items-center justify-center">
                <Icon size={17} className="text-accent" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-100 mb-2">{p.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{p.body}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Data retention table */}
      <div className="mb-6">
        <h2 className="text-xl font-bold tracking-tight text-zinc-100 mb-1">Data retention</h2>
        <p className="text-sm text-zinc-500">What we store, where, and for how long.</p>
      </div>
      <div className="border border-zinc-800 rounded-xl overflow-hidden">
        {RETENTION.map((r, i) => (
          <div
            key={r.label}
            className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-4 ${
              i !== RETENTION.length - 1 ? 'border-b border-zinc-800/60' : "'
            }`}
          >
            <span className=\"text-sm font-medium text-zinc-300\">{r.label}</span>
            <span className=\"text-sm text-zinc-500 font-mono text-left sm:text-right\">{r.value}</span>
          </div>
        ))}
      </div>

      <div className=\"mt-12 p-6 rounded-xl border border-accent/15 bg-accent/5\">
        <p className=\"text-sm text-zinc-400 leading-relaxed\">
          <span className=\"text-accent font-semibold\">Questions or concerns?</span>{" '}
          Email{' '}
          <a href="mailto:safety@agent.run" className="text-accent hover:underline">
            safety@agent.run
          </a>
          . We respond within one business day and publish our security disclosure policy at{' '}
          <a href="/security" className="text-accent hover:underline">
            agent.run/security
          </a>
          .
        </p>
      </div>
    </div>
  )
}

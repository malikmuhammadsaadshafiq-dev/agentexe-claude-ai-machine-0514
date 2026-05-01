import type { Metadata } from 'next'
import { Eye, MousePointer2, GitBranch, ShieldCheck, HardDrive } from 'lucide-react'

export const metadata: Metadata = {
  title: "Features — Agent.exe',
  description: "Screen capture, physical desktop control, multi-step task planning, safety guardrails, and local-only mode.',
}

const FEATURES = [
  {
    icon: Eye,
    tag: "Vision',
    title: "Pixel-perfect screen analysis',
    body: "Agent.exe captures your display at native resolution — up to 5K on Retina. Claude identifies UI elements, reads text, and tracks state changes across apps without any accessibility APIs or browser extensions.',
    code: `> screen.capture(display=0, scale=2.0)
> Analyzing 5120x2880 frame...
> Found 147 interactive elements
> Active window: \"Notion — Q3 OKRs\"`,
  },
  {
    icon: MousePointer2,
    tag: "Control',
    title: "Physical keyboard and mouse',
    body: "Moves the real cursor, types real keystrokes, and clicks real buttons — the same as a human operator. Works across every app, native or web, with sub-pixel precision and configurable input speed.',
    code: `> mouse.move(x=847, y=412, duration=0.3)
> mouse.click(button="left")
> keyboard.type("Q3 board summary")
> keyboard.hotkey("cmd", "return")`,
  },
  {
    icon: GitBranch,
    tag: "Planning',
    title: "Adaptive multi-step orchestration',
    body: "Tasks are broken into a structured plan before execution starts. If a step fails — a modal appears, a CAPTCHA blocks access, a site layout changes — the agent replans and recovers automatically rather than halting.',
    code: `Plan: \"book Tokyo flight\"
  1. Open google.com/flights     [done]
  2. Set route TYO May 15-22     [done]
  3. Evaluate top 5 results      [done]
  4. Select JAL 006              [running]
  5. Complete checkout           [pending]`,
  },
  {
    icon: ShieldCheck,
    tag: "Safety',
    title: "Configurable permission guardrails',
    body: "You define a per-task allowlist: which apps can be opened, which domains can be visited, whether payments or file deletions require confirmation. The agent cannot act outside those boundaries.',
    code: `permissions:
  allowed_apps: [Chrome, Notion, Slack]
  allowed_domains:
    - "google.com/flights"
    - "notion.so"
  require_confirm: [checkout, delete]
  max_duration: 300s`,
  },
  {
    icon: HardDrive,
    tag: "Privacy',
    title: "Local-only mode — nothing leaves your machine',
    body: "Enable local mode and zero screen data is transmitted to Anthropic or Agent.exe servers. The Claude API call contains only text descriptions you approved. Task transcripts stay on-device.',
    code: `config:
  mode: local
  screen_upload: false
  transcript_sync: false
  api_endpoint: local  # uses on-device cache`,
  },
]

export default function FeaturesPage() {
  return (
    <div className=\"max-w-7xl mx-auto px-6 sm:px-10 py-20\">
      {/* Header */}
      <div className=\"mb-20 max-w-[42ch]\">
        <p className=\"text-xs font-mono text-zinc-600 uppercase tracking-widest mb-4\">
          Capabilities
        </p>
        <h1 className=\"text-4xl md:text-5xl font-bold tracking-tighter text-zinc-100 leading-tight\">
          Built for real workflows,<br />not demos.
        </h1>
        <p className=\"mt-4 text-zinc-400 leading-relaxed\">
          Every feature ships because an actual user needed to automate something
          they were doing manually every day.
        </p>
      </div>

      {/* Zig-zag feature layout */}
      <div className=\"flex flex-col gap-0 divide-y divide-zinc-800/50\">
        {FEATURES.map((f, i) => {
          const Icon = f.icon
          const flip = i % 2 === 1
          return (
            <div
              key={f.tag}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 py-16 ${
                flip ? "lg:[direction:rtl]' : "'
              }`}
            >
              {/* Copy */}
              <div className={flip ? "lg:[direction:ltr]' : "'}>
                <div className=\"flex items-center gap-2 mb-5\">
                  <div className=\"w-7 h-7 rounded-md border border-zinc-800 bg-zinc-900 flex items-center justify-center\">
                    <Icon size={14} className=\"text-accent\" strokeWidth={1.5} />
                  </div>
                  <span className=\"text-xs font-mono text-zinc-600 uppercase tracking-widest\">
                    {f.tag}
                  </span>
                </div>
                <h2 className=\"text-2xl font-bold tracking-tight text-zinc-100 mb-4\">
                  {f.title}
                </h2>
                <p className=\"text-zinc-400 leading-relaxed text-[15px] max-w-[48ch]\">{f.body}</p>
              </div>

              {/* Code block */}
              <div className={flip ? "lg:[direction:ltr]' : ''}>
                <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
                  <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-zinc-800 bg-zinc-800/50">
                    <span className="w-2 h-2 rounded-full bg-red-500/40" />
                    <span className="w-2 h-2 rounded-full bg-yellow-500/40" />
                    <span className="w-2 h-2 rounded-full bg-accent/40" />
                  </div>
                  <pre className="p-5 text-xs font-mono text-zinc-400 leading-relaxed whitespace-pre overflow-x-auto">
                    <code>{f.code}</code>
                  </pre>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

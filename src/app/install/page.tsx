import type { Metadata } from 'next'
import OSDetectButton from '@/components/OSDetectButton'
import { Copy } from 'lucide-react'

export const metadata: Metadata = {
  title: "Download — Agent.exe',
  description: "Download Agent.exe for macOS, Windows, or Linux. Get started in under 3 minutes.',
}

const CHECKSUMS = [
  { file: "agent-exe-0.9.4-arm64.dmg', sha: "a3f8c2d14...9b7e1f' },
  { file: "agent-exe-0.9.4-x64.dmg', sha: "b7d4a9e21...c2f3a8' },
  { file: "agent-exe-0.9.4-setup.exe', sha: "e1c7b3a84...f6d2e9' },
  { file: "agent-exe-0.9.4-amd64.deb', sha: "f4e9d2c17...a8b5c3' },
  { file: "agent-exe-0.9.4-x86_64.rpm', sha: "d2b8f4a93...e7c1d4' },
  { file: "agent-exe-0.9.4-x86_64.AppImage', sha: "c9a3e7f28...b4d6e1' },
]

const QUICKSTART = `# 1. Open Agent.exe after installing
# 2. Paste your Anthropic API key when prompted
# 3. Type your first task and press Run

agent.exe run "summarize my unread emails and draft replies"`

export default function InstallPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 py-20">
      {/* Header */}
      <div className="mb-14 max-w-[40ch]">
        <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-4">
          Download
        </p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-100 leading-tight mb-4">
          Get started in 3 minutes.
        </h1>
        <p className="text-zinc-400 leading-relaxed">
          Agent.exe is a native desktop app. No cloud account required for local mode.
          Bring your own Anthropic API key.
        </p>
      </div>

      {/* OS selector */}
      <div className="mb-14">
        <p className="text-sm font-medium text-zinc-400 mb-4">
          Select your platform — your OS has been detected automatically
        </p>
        <div className="max-w-xl">
          <OSDetectButton />
        </div>
      </div>

      {/* Quickstart */}
      <div className="mb-14">
        <h2 className="text-lg font-semibold text-zinc-100 mb-4">Quickstart</h2>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800 bg-zinc-800/50">
            <span className="text-xs text-zinc-600 font-mono">quickstart.sh</span>
            <button className="text-zinc-600 hover:text-zinc-400 transition-colors">
              <Copy size={13} strokeWidth={2} />
            </button>
          </div>
          <pre className="p-5 text-xs font-mono text-zinc-400 leading-relaxed overflow-x-auto">
            <code>{QUICKSTART}</code>
          </pre>
        </div>
      </div>

      {/* Requirements */}
      <div className="mb-14 grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-800/40 rounded-2xl overflow-hidden">
        {[
          { os: "macOS', req: "macOS 13 Ventura or later\nApple Silicon or Intel\n8 GB RAM minimum' },
          { os: "Windows', req: "Windows 10 22H2 or later\n64-bit only\n8 GB RAM minimum' },
          { os: "Linux', req: "Ubuntu 22.04+ / Fedora 38+\nX11 or Wayland\n8 GB RAM minimum' },
        ].map((r) => (
          <div key={r.os} className="bg-zinc-950 p-6">
            <p className="text-sm font-semibold text-zinc-300 mb-2">{r.os}</p>
            <pre className="text-xs text-zinc-600 font-mono leading-relaxed whitespace-pre">{r.req}</pre>
          </div>
        ))}
      </div>

      {/* Checksums */}
      <div>
        <h2 className="text-lg font-semibold text-zinc-100 mb-1">SHA-256 checksums</h2>
        <p className="text-sm text-zinc-500 mb-5">Verify your download before installing.</p>
        <div className="border border-zinc-800 rounded-xl overflow-hidden">
          {CHECKSUMS.map((c, i) => (
            <div
              key={c.file}
              className={`flex flex-col sm:flex-row sm:items-center gap-2 px-5 py-3.5 ${
                i !== CHECKSUMS.length - 1 ? 'border-b border-zinc-800/60' : ''
              }`}
            >
              <span className="text-sm text-zinc-400 shrink-0 min-w-[260px]">{c.file}</span>
              <span className="text-xs font-mono text-zinc-600 break-all">{c.sha}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
